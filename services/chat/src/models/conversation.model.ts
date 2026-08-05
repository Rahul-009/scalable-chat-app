import mongoose, { Document, Schema } from "mongoose";

export interface IConversation extends Document {
  users: string[];
  latestMessage: {
    text: string;
    sender: string;
  };

  createdAt: Date;
  updatedAt: Date;
}

const schema: Schema<IConversation> = new Schema(
  {
    users: [{ type: String, required: true }],
    latestMessage: {
      text: String,
      sender: String,
    },
  },
  {
    timestamps: true,
  },
);

export const Conversation = mongoose.model<IConversation>(
  "Conversation",
  schema,
);
