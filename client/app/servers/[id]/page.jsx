'use client';
import { useEffect, useState } from 'react';
import { io } from 'socket.io-client';
import { Archive, Database, FileText, Power, RotateCcw, Settings, Terminal, Users } from 'lucide-react';
import Shell from '../../../components/Shell';
import Card from '../../../components/Card';
import { SOCKET_URL, demo } from '../../../lib/api';

export default function ServerController({ params }) {
  const server = demo.servers.find(s => s.id === params.id) || demo.servers[0];
  const [tab, setTab] = useState('console');
  const [logs, setLogs] = useState(['[GTX] Console booting...', '[GTX] WebSocket bridge ready']);
  useEffect(() => {
    const socket = io(SOCKET_URL);
    socket.emit('join-server', server.id);
    socket.on('console', line => setLogs(x => [...x, line]));
    return () => socket.disconnect();
  }, [server.id]);
  return <Shell title={server.name} subtitle={`${server.egg_name} - ${server.ip}:${server.port}`}><div className="grid gap-5"><Card><div className="flex flex-wrap gap-2">{['start','restart','stop','kill','reinstall','clone'].map(a=><button key={a} className={a==='start'?'btn-primary':'btn-ghost'}>{a}</button>)}</div><div className="mt-5 grid gap-3 md:grid-cols-3">{['CPU 42%','RAM 68%','Disk 31%'].map(x=><div key={x} className="rounded-xl bg-white/5 p-4">{x}</div>)}</div></Card><Card><div className="mb-5 flex flex-wrap gap-2">{[['console',Terminal],['files',FileText],['databases',Database],['backups',Archive],['subusers',Users],['settings',Settings]].map(([key,Icon])=><button key={key} onClick={()=>setTab(key)} className={tab===key?'btn-primary':'btn-ghost'}><Icon className="inline" size={16}/> {key}</button>)}</div>{tab==='console'&&<div className="terminal min-h-96 rounded-xl p-4 text-sm">{logs.map((l,i)=><p key={i}>{l}</p>)}<p className="animate-pulse">gtx@server:~$ _</p></div>}{tab!=='console'&&<div className="grid gap-3">{['server.properties','plugins/','backups/','startup variables','network allocations'].map(x=><div key={x} className="rounded-xl bg-white/5 p-4">{x}</div>)}</div>}</Card></div></Shell>;
}
