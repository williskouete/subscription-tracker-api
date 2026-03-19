import transporter, { accountEmail } from '../config/nodemailer.js';
import {emailTemplates} from "./email-template.js";
import dayjs from "dayjs";

export const sendReminderEmail = async ({ to, type, subscription }) => {
    console.log('sendReminderEmail called with:', { to, type });

    if (!to || !type) throw new Error('Missing required parameters');

    const template = emailTemplates.find((temp) => temp.label === type);
    console.log('template found:', template ? 'yes' : 'no');

    if (!template) throw new Error(`Invalid email type: ${type}`);

    const mailInfo = {
        userName: subscription.user.name,
        subscriptionName: subscription.name,
        renewalDate: dayjs(subscription.renewalDate).format('MMM D, YYYY'),
        planName: subscription.name,
        price: `${subscription.currency} ${subscription.price} (${subscription.frequency})`,
        paymentMethod: subscription.paymentMethod,
    };

    const message = template.generateBody(mailInfo);
    const subject = template.generateSubject(mailInfo);

    await transporter.sendMail({
        from: accountEmail,
        to,
        subject,
        html: message,
    });
};