import type {GroupMember,PartnerId} from '@/lib/types';
const names=['Iris','Jenny','Mia','Leo','Noah'];
export function demoFriends(week:string):GroupMember[]{const ids:PartnerId[]=['lili','tuan','popo','momo','nono','kaka'];const seed=[...week].reduce((n,c)=>n+c.charCodeAt(0),0);return names.map((nickname,i)=>({id:`demo-${i}`,nickname,partner:ids[(seed+i*7)%6],score:[148,132,117,96,84][i]+seed%11}))}
