import mongoose from "mongoose";

const subscriptionSchema = new mongoose.Schema({
   name: {
       type: String,
       required: true,
       trim: true,
       minLength: 2,
       maxLength: 100,
   },
    price: {
       type: Number,
        required: [true, 'Subscription price is required'],
        min: [0, 'Price must be greater than 0'],
        max: [1000, 'Price must not exceed 1000']
    },
    currency: {
       type: String,
        enum: ['USD', 'EUR', 'XAF'],
        default: 'USD',
    },
    frequency: {
       type: String,
        enum: ['daily', 'weekly',  'monthly',   'yearly'],
    },
    category: {
       type: String,
        enum: ['sports', 'news', 'entertainment', 'lifestyle', 'technology', 'finance', 'politics', 'love', 'other'],
        required: true,
    },
    paymentMethod: {
       type: String,
        enum: ['Credit Card', 'Debit Card', 'PayPal', 'Bank Transfer', 'other']
    },
    subscriptionStatus: {
       type: String,
        enum: ['active', 'canceled', 'expired'],
        default: 'active',
    },
    startDate: {
       type: Date,
        required: true,
        validate: {
           validator: (date) => date <= new Date(),
            message: 'Start date must be in the past'
        }
    },
    renewalDate: {
       type: Date,
        validate: {
           validator: function(date) {
               return date > this.Date();
           },
            message: 'Renewal date must be after the start date'
        }
    },
    user: {
       type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true,
        index: true,
    }
}, {timestamps: true});

// auto calculate the renewal date if missing
subscriptionSchema.pre('save', async function (next) {
    if(!this.renewalDate) {
        const renewalPeriod = {
            daily: 1,
            weekly: 7,
            monthly: 30,
            yearly: 365,
        };

        this.renewalDate = new Date(this.startDate);
        this.renewalDate.setDate(this.renewalDate.getDate() + renewalPeriod[this.frequency]);
    }
});

const  Subscription = mongoose.model('Subscription', subscriptionSchema);

export default Subscription;