'use client';
import {partnerAsset,type PartnerKey,type PartnerStage} from '@/lib/v2/registry';
export function Partner({id,stage='lv1',className=''}:{id:PartnerKey;stage?:PartnerStage;className?:string}){return <img className={`v2-partner ${id} ${stage} ${className}`} src={partnerAsset(id,stage)} alt={`${id.toUpperCase()} ${stage==='egg'?'蛋':stage.toUpperCase()}`} draggable={false}/>}
