const cron = require("node-cron");
const Installment = require("../models/Installment");
const { sendSms } = require("../services/notificationService");

module.exports = function initReminders() {
  // run daily at 09:00
  cron.schedule(
    "0 9 * * *",
    async () => {
      console.log("[Cron] Running overdue reminder job...");
      try {
        const today = new Date();
        const plans = await Installment.find().populate("customer");
        for (const p of plans) {
          for (const pay of p.payments) {
            if (
              pay.amountPaid < pay.amountDue &&
              new Date(pay.dueDate) <= today
            ) {
              const days = Math.floor(
                (today - new Date(pay.dueDate)) / (1000 * 60 * 60 * 24)
              );
              const msg = `Dear ${
                p.customer.name
              }, your installment due on ${new Date(
                pay.dueDate
              ).toLocaleDateString()} is overdue by ${days} days. Due amount: ৳${(
                pay.amountDue - pay.amountPaid
              ).toFixed(2)}.`;
              if (p.customer.phone) await sendSms(p.customer.phone, msg);
              console.log("[Cron] Reminder sent for", p.customer.phone);
            }
          }
        }
      } catch (err) {
        console.error("[Cron] error", err);
      }
    },
    { timezone: "Asia/Dhaka" }
  );
};
