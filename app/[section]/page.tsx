import {School} from '@/components/v2/School';
import {notFound} from 'next/navigation';
export default async function Page({params}:{params:Promise<{section:string}>}){const {section}=await params;if(!['home','training','onboarding','explore','wonder-book','friends','growth'].includes(section))notFound();return <School/>}
