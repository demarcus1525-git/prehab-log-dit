"use client";
import React from 'react';
import { ChevronLeft, User, Award, MapPin, Calendar, Quote } from 'lucide-react';
import Link from 'next/link';
import { teamMembers } from '@/data/team';
import { notFound } from 'next/navigation';

export default function TeamMemberPage({ params }: { params: { id: string } }) {
  const member = teamMembers[params.id];

  if (!member) {
    notFound();
  }

  return (
    <div className="py-4 pb-24">
      {/* Header */}
      <div className="flex items-center gap-3 mb-8 border-b border-slate-200 pb-4">
        <Link href="/" className="p-2 bg-white rounded-full shadow-sm border border-slate-200 hover:bg-slate-50 transition-colors">
          <ChevronLeft size={20} className="text-slate-600" />
        </Link>
        <div>
          <h1 className="text-2xl font-extrabold text-slate-800">{member.name} 프로필</h1>
          <p className="text-xs font-bold text-blue-500 tracking-wide uppercase mt-1">{member.role}</p>
        </div>
      </div>

      <div className="space-y-6">
        {/* Profile Card */}
        <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm flex flex-col items-center text-center relative overflow-hidden">
          <div className="absolute top-0 w-full h-24 bg-gradient-to-r from-blue-500 to-indigo-600"></div>
          
          <div className="w-24 h-24 bg-white rounded-full p-1 shadow-lg relative z-10 mt-6 mb-4">
            <div className="w-full h-full bg-slate-100 rounded-full flex items-center justify-center text-slate-400 overflow-hidden">
              <User size={48} />
              {/* 사진 등록 시 img 태그로 교체 */}
            </div>
          </div>
          
          <h2 className="text-2xl font-extrabold text-slate-800 mb-1">{member.name}</h2>
          <p className="text-xs font-bold bg-blue-50 text-blue-600 px-3 py-1 rounded-full mb-6 border border-blue-100">
            {member.role}
          </p>

          <div className="w-full bg-slate-50 p-4 rounded-2xl border border-slate-100 relative">
            <Quote className="absolute -top-3 -left-2 text-blue-200" size={32} />
            <p className="text-sm font-bold text-slate-600 italic">"{member.motto}"</p>
          </div>
        </div>

        {/* Info Grid */}
        <div className="grid grid-cols-2 gap-4">
          <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm flex flex-col gap-1">
            <div className="flex items-center gap-1.5 text-slate-400 mb-1">
              <Calendar size={14} />
              <span className="text-[10px] font-bold uppercase">생년월일 및 나이</span>
            </div>
            <span className="text-sm font-extrabold text-slate-700">{member.dob}</span>
            <span className="text-xs font-medium text-slate-500">({member.age})</span>
          </div>
          <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm flex flex-col gap-1">
            <div className="flex items-center gap-1.5 text-slate-400 mb-1">
              <MapPin size={14} />
              <span className="text-[10px] font-bold uppercase">태어난 곳 (출생지)</span>
            </div>
            <span className="text-sm font-extrabold text-slate-700">{member.birthplace}</span>
            <span className="text-xs font-medium text-slate-500">자랑스러운 고향</span>
          </div>
        </div>

        {/* Fun & Awards Section */}
        <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm">
          <div className="flex items-center gap-2 mb-4 border-b border-slate-100 pb-3">
            <Award className="text-amber-500" size={20} />
            <h3 className="font-extrabold text-slate-800">화려한 이력 및 수상 경력</h3>
          </div>
          <ul className="space-y-3">
            {member.awards.map((award, idx) => (
              <li key={idx} className="flex items-start gap-3 bg-amber-50/50 p-3 rounded-xl border border-amber-100/50">
                <span className="w-5 h-5 bg-amber-100 text-amber-600 rounded-full flex items-center justify-center text-[10px] font-bold shrink-0 mt-0.5">
                  {idx + 1}
                </span>
                <span className="text-sm font-bold text-slate-700 leading-snug">{award}</span>
              </li>
            ))}
          </ul>
          <p className="text-[10px] text-slate-400 mt-4 text-center">
            * 유머와 신뢰를 동시에 잡기 위한 작성란입니다. 추후 수정 가능합니다.
          </p>
        </div>
      </div>
    </div>
  );
}
