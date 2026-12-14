process.env.NODE_ENV = "test";

const test = require("node:test");
const assert = require("node:assert/strict");
const http = require("node:http");
const { PassThrough } = require("node:stream");

const User = require("../models/User");
const Query = require("../models/query");
const Salary = require("../models/Salary");
const Complaint = require("../models/Complaint");
const Enquiry = require("../models/Enquiry");
const Feedback = require("../models/Feedback");
const app = require("../index");

function request(path, options = {}) {
  return new Promise((resolve, reject) => {
    const reqStream = new PassThrough();
    const resSocket = new PassThrough();
    const chunks = [];

    const bodyBuf = options.body ? Buffer.from(options.body, "utf8") : null;

    reqStream.method = options.method || "GET";
    reqStream.url = path;
    reqStream.headers = {
      "content-type": "application/json",
      ...(bodyBuf ? { "content-length": String(bodyBuf.length) } : {}),
      ...(options.headers || {}),
    };
    reqStream.connection = resSocket;
    reqStream.socket = resSocket;

    const res = new http.ServerResponse(reqStream);
    res.assignSocket(resSocket);

    resSocket.on("data", (chunk) => chunks.push(chunk));
    res.on("finish", () => {
      const raw = Buffer.concat(chunks).toString("utf8");
      const headerEnd = raw.indexOf("\r\n\r\n");
      const rawBody = headerEnd >= 0 ? raw.slice(headerEnd + 4) : raw;
      try {
        resolve({
          status: res.statusCode,
          body: rawBody ? JSON.parse(rawBody) : null,
        });
      } catch (err) {
        reject(new Error(`Invalid JSON response (${res.statusCode}): ${rawBody}`));
      }
    });
    res.on("error", reject);

    app.handle(reqStream, res);

    if (bodyBuf) {
      reqStream.push(bodyBuf);
    }
    reqStream.push(null);
  });
}

test("GET /health returns ok", async () => {
  const { status, body } = await request("/health");
  assert.equal(status, 200);
  assert.deepEqual(body, { status: "ok" });
});

test("POST /addquery validates uid and missing users", async () => {
  const missing = await request("/addquery", {
    method: "POST",
    body: JSON.stringify({ subject: "Help" }),
  });
  assert.equal(missing.status, 400);
  assert.equal(missing.body.msg, "User ID (uid) is required");

  const origFindById = User.findById;
  User.findById = async () => null;
  try {
    const notFound = await request("/addquery", {
      method: "POST",
      body: JSON.stringify({ uid: "nonexistent", subject: "Help" }),
    });
    assert.equal(notFound.status, 404);
    assert.equal(notFound.body.msg, "User not found");
  } finally {
    User.findById = origFindById;
  }
});

test("POST /addquery increments querycount for valid user", async () => {
  const origFindById = User.findById;
  const origCreate = Query.create;

  const mockUser = {
    _id: "u1",
    querycount: 1,
    saved: false,
    async save() {
      this.saved = true;
    },
  };

  User.findById = async () => mockUser;
  Query.create = async (payload) => ({ _id: "q1", ...payload });

  try {
    const res = await request("/addquery", {
      method: "POST",
      body: JSON.stringify({ uid: "u1", subject: "Payroll", status: "pen" }),
    });
    assert.equal(res.status, 201);
    assert.equal(res.body.msg, "Query added");
    assert.equal(mockUser.querycount, 2);
    assert.equal(mockUser.saved, true);
  } finally {
    User.findById = origFindById;
    Query.create = origCreate;
  }
});

test("GET / excludes password field and PATCH/DELETE return 404 when missing", async () => {
  const origFind = User.find;
  const origFindByIdAndUpdate = User.findByIdAndUpdate;
  const origFindByIdAndDelete = User.findByIdAndDelete;

  let selectedArg = null;
  User.find = () => ({
    select(arg) {
      selectedArg = arg;
      return Promise.resolve([{ _id: "u1", firstname: "Monika", email: "m@example.com" }]);
    },
  });
  User.findByIdAndUpdate = async () => null;
  User.findByIdAndDelete = async () => null;

  try {
    const listRes = await request("/");
    assert.equal(listRes.status, 200);
    assert.equal(selectedArg, "-password");
    assert.equal(listRes.body[0].firstname, "Monika");

    const patchRes = await request("/u999", {
      method: "PATCH",
      body: JSON.stringify({ firstname: "Updated" }),
    });
    assert.equal(patchRes.status, 404);

    const delRes = await request("/u999", { method: "DELETE" });
    assert.equal(delRes.status, 404);
  } finally {
    User.find = origFind;
    User.findByIdAndUpdate = origFindByIdAndUpdate;
    User.findByIdAndDelete = origFindByIdAndDelete;
  }
});

test("Admin query transitions and salary mutations return 404 when record is missing", async () => {
  const origQueryUpdate = Query.findByIdAndUpdate;
  const origSalUpdate = Salary.findByIdAndUpdate;
  const origSalDelete = Salary.findByIdAndDelete;

  Query.findByIdAndUpdate = async () => null;
  Salary.findByIdAndUpdate = async () => null;
  Salary.findByIdAndDelete = async () => null;

  try {
    const proRes = await request("/admin/changetopro/missing");
    assert.equal(proRes.status, 404);

    const compRes = await request("/admin/changetocomp/missing");
    assert.equal(compRes.status, 404);

    const sendRes = await request("/sal/send/missing", {
      method: "PATCH",
      body: JSON.stringify({ status: "Paid" }),
    });
    assert.equal(sendRes.status, 404);

    const editRes = await request("/sal/edit/missing", {
      method: "PATCH",
      body: JSON.stringify({ salary: 5000 }),
    });
    assert.equal(editRes.status, 404);

    const delRes = await request("/sal/delete/missing", { method: "DELETE" });
    assert.equal(delRes.status, 404);
  } finally {
    Query.findByIdAndUpdate = origQueryUpdate;
    Salary.findByIdAndUpdate = origSalUpdate;
    Salary.findByIdAndDelete = origSalDelete;
  }
});

test("Submission routes validate fields, return 404 on empty, and avoid stack leaks on error", async () => {
  const missingComplaint = await request("/complaint/submit", {
    method: "POST",
    body: JSON.stringify({ name: "Monika" }),
  });
  assert.equal(missingComplaint.status, 400);

  const missingEnquiry = await request("/enquiry/submit", {
    method: "POST",
    body: JSON.stringify({ name: "Monika", email: "m@example.com" }),
  });
  assert.equal(missingEnquiry.status, 400);

  const origComplaintFind = Complaint.find;
  const origEnquiryFind = Enquiry.find;
  const origFeedbackFind = Feedback.find;

  Complaint.find = async () => [];
  Enquiry.find = async () => [];
  Feedback.find = async () => {
    throw new Error("Simulated DB failure");
  };

  try {
    const cRes = await request("/complaint");
    assert.equal(cRes.status, 404);

    const eRes = await request("/enquiry");
    assert.equal(eRes.status, 404);

    const fRes = await request("/feedback");
    assert.equal(fRes.status, 500);
    assert.equal(fRes.body.error, undefined);
  } finally {
    Complaint.find = origComplaintFind;
    Enquiry.find = origEnquiryFind;
    Feedback.find = origFeedbackFind;
  }
});
