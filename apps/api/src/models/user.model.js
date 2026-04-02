import mongoose from "mongoose";
import { formatAR } from "../utils/dates.js";
const  {Schema, model, models} = mongoose;

const userSchema = new Schema(
  {
    username: { type: String, required: true, trim: true },
    nombre:   { type: String, required: true, trim: true },
    email:    { type: String, trim: true, lowercase: true, sparse: true },
    passHash: { type: String, required: true,select: false }, 
    rol:      { type: String, enum: ["ADMIN", "TECNICO", "USUARIO"], default: "USUARIO" },
    activo:   { type: Boolean, default: true }
  },
  { timestamps: true }
);

userSchema.index({ username: 1 }, { unique: true });

userSchema.set('toJSON', {
  transform: (_doc, ret) => {
    ret.id = ret._id.toString();
    delete ret._id;
    delete ret.passHash;

    ret.createdAtLocal = formatAR(ret.createdAt);
    ret.updatedAtLocal = formatAR(ret.updatedAt);
    return ret;
  },
});

const User = models.user || model('user',userSchema);

export default User;
