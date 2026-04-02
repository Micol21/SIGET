import mongoose from "mongoose";
import { formatAR } from "../utils/dates.js";
const { Schema, model, models } = mongoose;

const insumoSchema = new Schema(
  {
    
    tipo:          { type: String, required: true, trim: true },
    marca:         { type: String, trim: true },
    modelo:        { type: String, trim: true },
    codigo:        { type: String, trim: true },
    estado:        {type: String,enum: ["DISPONIBLE", "ASIGNADO", "BAJA"],default: "DISPONIBLE",},
    stock:         { type: Number, default: 0, min: 0 },
    ubicacion:     { type: String, trim: true },
    observaciones: { type: String, trim: true },
  },
  { timestamps: true } 
);


insumoSchema.index({ codigo: 1 }, { unique: true });


insumoSchema.set("toJSON", {
  transform: (_doc, ret) => {
    ret.id = ret._id.toString();
    delete ret._id;

    ret.createdAtLocal = formatAR(ret.createdAt);
    ret.updatedAtLocal = formatAR(ret.updatedAt);
    return ret;
  },
});


const Insumo = models.insumo || model("insumo", insumoSchema);

export default Insumo;
