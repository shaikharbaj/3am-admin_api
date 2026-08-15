import mongoose,{Document,Schema} from 'mongoose';
export interface IAdmin extends Document {email:string; password:string;}
const schema=new Schema<IAdmin>({email:{type:String,required:true,unique:true,lowercase:true},password:{type:String,required:true}},{timestamps:true});
export const Admin=mongoose.model<IAdmin>('Admin',schema);
