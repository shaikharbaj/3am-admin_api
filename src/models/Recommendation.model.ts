import mongoose,{Document,Schema} from 'mongoose';
export interface IRecommendation extends Document {nickname?:string|null; recommendation:string; createdAt:Date; updatedAt:Date;}
const schema=new Schema<IRecommendation>({nickname:{type:String,required:false,default:null},recommendation:{type:String,required:true}},{timestamps:true,versionKey:false});
export const Recommendation=mongoose.model<IRecommendation>('Recommendation',schema);
