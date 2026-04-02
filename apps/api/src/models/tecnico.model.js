import mongoose from "mongoose";
import { formatAR } from "../utils/dates.js";
const { Schema, model, models } = mongoose;

const tecnicoSchema = new Schema(
  {
    legajo: { type: String, required: true, trim: true },
    nombre: { type: String, required: true, trim: true },
    activo: { type: Boolean, default: true },
  },
  { timestamps: true } 
);


tecnicoSchema.index({ legajo: 1 }, { unique: true });


tecnicoSchema.set("toJSON", {
  transform: (_doc, ret) => {
    ret.id = ret._id.toString();
    delete ret._id;

    ret.createdAtLocal = formatAR(ret.createdAt);
    ret.updatedAtLocal = formatAR(ret.updatedAt);
    return ret;
  },
});


const Tecnico = models.tecnico || model("tecnico", tecnicoSchema);

export default Tecnico;
