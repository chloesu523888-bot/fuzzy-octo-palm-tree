/** A learning context is configuration, never a rule about a child's identity. */
export interface SchoolContext {
 school: string | null;
 yearGroup: string | null;
 term: string | null;
 curriculum: string | null;
 contentPackId: string;
 metadata?: Record<string,string>;
}
export interface ContentPack {
 id:string;
 title:string;
 modules:string[];
 sourceLabel:string;
 schoolContext?:Partial<Omit<SchoolContext,'contentPackId'>>;
}
export const starterPack:ContentPack={id:'starter-language',title:'Starter language content',modules:['english'],sourceLabel:'Existing V1 supplied learning material'};
export const defaultSchoolContext=():SchoolContext=>({school:null,yearGroup:null,term:null,curriculum:null,contentPackId:starterPack.id});
