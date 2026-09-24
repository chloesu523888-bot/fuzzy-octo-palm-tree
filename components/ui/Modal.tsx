'use client';
import { useEffect,useRef } from 'react';
import { X } from 'lucide-react';
export function Modal({title,onClose,children,wide=false}:{title:string;onClose:()=>void;children:React.ReactNode;wide?:boolean}){const dialog=useRef<HTMLDialogElement>(null);useEffect(()=>{const el=dialog.current;el?.showModal();const previous=document.body.style.overflow;document.body.style.overflow='hidden';return()=>{el?.close();document.body.style.overflow=previous}},[]);return <dialog ref={dialog} className={`modal ${wide?'wide':''}`} onCancel={e=>{e.preventDefault();onClose()}} aria-label={title}><header className="modal-header"><h2>{title}</h2><button aria-label="关闭" className="icon-button" onClick={onClose}><X size={22}/></button></header>{children}</dialog>}
