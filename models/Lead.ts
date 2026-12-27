import { model, models, Schema, type InferSchemaType, type Model } from "mongoose";
import { LOAN_TYPES } from "@/lib/site";

const leadSchema = new Schema(
  {
    // one per filled form: a resend updates nothing instead of creating a copy
    submissionId: { type: String, required: true, unique: true },
    name: { type: String, required: true, trim: true, maxlength: 80 },
    phone: { type: String, required: true, match: /^[6-9]\d{9}$/ },
    loanType: { type: String, required: true, enum: LOAN_TYPES },
    consentAt: { type: Date, required: true },
    suspectedSpam: { type: Boolean, default: false },
    status: { type: String, enum: ["new", "contacted", "closed"], default: "new" },
  },
  // acknowledge only after a majority of nodes have journalled the write
  { timestamps: true, writeConcern: { w: "majority", j: true } },
);

export type Lead = InferSchemaType<typeof leadSchema>;

export const LeadModel: Model<Lead> = (models.Lead as Model<Lead>) ?? model<Lead>("Lead", leadSchema);
