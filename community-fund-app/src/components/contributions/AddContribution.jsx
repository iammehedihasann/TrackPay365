import { useContext, useState } from "react";
import { FundContext } from "../../context/FundContext";
import { addDoc, collection, serverTimestamp } from "firebase/firestore";
import { db } from "../../firebase";

import Input from "../common/Input";
import Button from "../common/Button";

const AddContribution = () => {
  const { members, contributions } = useContext(FundContext);

  const [memberId, setMemberId] = useState("");
  const [amount, setAmount] = useState("");
  const [week, setWeek] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!memberId || !amount || !week) {
      alert("All fields required");
      return;
    }

    const alreadyPaid = contributions.find(
      (c) => c.week === week && c.memberId === memberId
    );

    if (alreadyPaid) {
      alert(
        "This member already paid for this week এই সপ্তাহে আপনার টাকা দেওয়া হয়ে গেছে । পরবর্তীতে আপনাকে স্বাগতম "
      );
      return;
    }

    await addDoc(collection(db, "contributions"), {
      memberId,
      amount: Number(amount),
      week,
      paidDate: new Date().toISOString().split("T")[0],
      createdAt: serverTimestamp(),
    });

    setAmount("");
  };

  return (
    <div className="max-w-md mx-auto mt-6 mb-2 bg-white border rounded-lg shadow-md p-6">
      {" "}
      <h3 className="text-2xl font-semibold mb-4 text-gray-800 ">
        Add Weekly Contribution
      </h3>
      <form onSubmit={handleSubmit} className="space-y-4">
        <label className="block text-xl font-medium text-gray-700  ">
          Member:
        </label>
        <br />
        <select
          onChange={(e) => setMemberId(e.target.value)}
          value={memberId}
          className="w-full border rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          <option value="">নিজেকে খুজুন :</option>
          {members.map((member) => (
            <option key={member.id} value={member.id}>
              {member.name}
            </option>
          ))}
        </select>
        <br />
        <Input
          label="তারিখ"
          type="week"
          value={week}
          onChange={(e) => setWeek(e.target.value)}
          className="border rounded"
          placeholder="তারিখ--মাস--বছর"
        />
        <br />
        <Input
          label="টাকার পরিমান "
          type="number"
          value={amount}
          className="border rounded"
          placeholder="উদাঃ ৫০ "
          onChange={(e) => setAmount(e.target.value)}
        />
        <Button text="অনুদান যোগ করুন " type="submit" />
      </form>
    </div>
  );
};
export default AddContribution;
