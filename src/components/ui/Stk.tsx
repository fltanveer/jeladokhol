import { img } from "@/lib/img";
export const Stk = ({ id, s = 40, alt = "" }: { id: string; s?: number; alt?: string }) => <img className="stk" src={img("st_" + id)} width={s} height={s} alt={alt} draggable={false} />;
