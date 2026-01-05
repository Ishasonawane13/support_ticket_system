const mongoose = require('mongoose');

const ticketSchema = mongoose.Schema({
    user : {
        type : mongoose.Schema.Types.ObjectId , 
        required : true,
        ref : 'User'
    },
    title : {
        type : String,
        required : true
    },
    description : {
        type : String,
        required : true
    },
    category : {
        type : String,
        enum : ['Hardware', 'Software', 'Network', 'Other'],
        default : 'Other'
    },
    priority : {
        type : String,
        enum : ['Low', 'Medium', 'High'],
        default : 'Low'
    },
    slaDeadline : {
        type: Date,
    },
    status : {
        type : String,
        enum : ['New' , 'Open' , 'Closed'],
        default : 'New'
    }
}, {
    timestamps: true
});

module.exports = mongoose.model('Ticket', ticketSchema);