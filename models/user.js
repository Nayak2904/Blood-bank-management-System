const mongoose = requre('mongoose');
const schema = mongoose.schema;
var mySchema = new schema(
    {
        name:{
            type: String,
            required: [true,'Neer your name mate.'],
            uppercase: true,
            trim: true,
        },
        bloodGroup:{
            type: String,
            validate: {
                validator: function(v){
                    return /(A|B|AB|O)[+-]/.test(v);
                },
                message: (props)=> `${props.value} is not a valid Blood Group!`,
            },
            required: [true, 'Need yout Blood Group.'],
            uppercase: true,
            trim: true,
        },
        city:{
            typr: String,
            required:[true, 'Need your city.'],
            uppercase: true,
            trim: true,
        },
        phone:{
            type: String,
            required: [true, 'Pone number is required.'],
            validate: {
                validator: function(v){
                    return /\d{10/.test(v);
                },
                message: (props)=> `${props.value} is not a valid phone number!`,
            },
            unique: true,
        },
        amount:{
            type: Number,
            default: 0,
            validate: {
                validator: function(v){
                    return v >= 0;
                },
                message: (props) => `${props.value} is not a valid amount to Donate!`
            },
        },
        address: {
            type: String,
            required: true,
        },
    },
    {
        timestamp: true,
    }
);

const UserModel = mongose.model('user', mySchema);
module.exports = UserModel;