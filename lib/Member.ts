import mongoose from "mongoose";

const MemberSchema = new mongoose.Schema({
  memberId: String,
  name: String,
  mobile: String,
  email: String,
  plan: String,
  joinDate: String,
  status: String,
});

export default mongoose.models.Member || mongoose.model("Member", MemberSchema);
