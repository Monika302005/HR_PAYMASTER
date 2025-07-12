const mongoose = require('mongoose');
salarySchema = mongoose.Schema({
    eid: { type: String, ref: 'user' },
    salary:Number,
    date:String,
    month:String,
    status:String
},
{ timestamps: true }
)
Salary = mongoose.model('salary',salarySchema);
module.exports=Salary;