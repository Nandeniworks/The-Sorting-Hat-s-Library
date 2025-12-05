import React, { useEffect, useState } from 'react';
import { X, MessageCircle, User as UserIcon, Heart, Scroll, Users } from 'lucide-react';
import { Button } from './Button';
import { User } from 'firebase/auth';
import { getAllUsers } from '../services/firebase';

interface CommunityModalProps {
  onClose: () => void;
  user: User;
}

export const CommunityModal: React.FC<CommunityModalProps> = ({ onClose, user }) => {
  const [activeTab, setActiveTab] = useState<'common-room' | 'registry'>('common-room');
  const [registeredUsers, setRegisteredUsers] = useState<any[]>([]);
  const [loadingUsers, setLoadingUsers] = useState(false);

  // Fetch users when the registry tab is opened
  useEffect(() => {
    if (activeTab === 'registry') {
      setLoadingUsers(true);
      getAllUsers().then(users => {
        // Sort by last seen descending
        const sorted = users.sort((a, b) => 
          (b.lastSeen?.seconds || 0) - (a.lastSeen?.seconds || 0)
        );
        setRegisteredUsers(sorted);
        setLoadingUsers(false);
      });
    }
  }, [activeTab]);

  // Mock data for the "Common Room" chat
  const posts = [
    {
      user: "HermioneGranger42",
      house: "gryffindor",
      text: "Has anyone else read 'The History of Magic, Bathilda Bagshot'? I found the chapter on Goblin Rebellions particularly fascinating this time around!",
      likes: 154,
      time: "2 hours ago"
    },
    {
      user: "SebSallow",
      house: "slytherin",
      text: "Looking for recommendations on darker defensive spells. For... academic purposes, obviously. The library's restricted section is proving difficult to access.",
      likes: 89,
      time: "5 hours ago"
    },
    {
      user: "LunaL",
      house: "ravenclaw",
      text: "I believe the Nargles are hiding in the binding of my copy of 'Fantastic Beasts'. It keeps floating away when I'm not looking.",
      likes: 212,
      time: "1 day ago"
    },
    {
      user: "Cedric_D",
      house: "hufflepuff",
      text: "Just finished 'Quidditch Through the Ages'. Anyone up for a practice match near the Black Lake this weekend?",
      likes: 120,
      time: "1 day ago"
    }
  ];

  const getHouseColor = (house: string) => {
    switch(house) {
      case 'gryffindor': return 'text-gryffindor-red';
      case 'slytherin': return 'text-slytherin-green';
      case 'ravenclaw': return 'text-ravenclaw-blue';
      case 'hufflepuff': return 'text-hufflepuff-yellow';
      default: return 'text-parchment-400';
    }
  };

  const extractName = (email: string) => {
    return email.split('@')[0];
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fadeIn">
      <div className="relative w-full max-w-4xl h-[80vh] flex flex-col bg-dark-surface border-2 border-parchment-800 rounded-lg shadow-2xl overflow-hidden">
        
        {/* Header */}
        <div className="p-6 bg-black/40 border-b border-parchment-800 flex justify-between items-center">
            <h2 className="text-2xl font-display font-bold text-parchment-200 flex items-center gap-3">
              <MessageCircle className="text-parchment-400" />
              Hogwarts Community
            </h2>
            <button 
              onClick={onClose}
              className="p-2 text-parchment-400 hover:text-parchment-100 transition-colors"
            >
              <X size={24} />
            </button>
        </div>

        {/* Tabs */}
        <div className="flex border-b border-parchment-800/50 bg-black/20">
          <button 
            onClick={() => setActiveTab('common-room')}
            className={`flex-1 py-4 font-display tracking-widest text-sm transition-colors ${activeTab === 'common-room' ? 'bg-parchment-800/20 text-parchment-200 border-b-2 border-parchment-400' : 'text-parchment-400/60 hover:text-parchment-200'}`}
          >
            Common Room Chat
          </button>
          <button 
            onClick={() => setActiveTab('registry')}
            className={`flex-1 py-4 font-display tracking-widest text-sm transition-colors ${activeTab === 'registry' ? 'bg-parchment-800/20 text-parchment-200 border-b-2 border-parchment-400' : 'text-parchment-400/60 hover:text-parchment-200'}`}
          >
            School Registry (All Students)
          </button>
        </div>

        {/* Content */}
        <div className="flex-grow overflow-y-auto p-6 space-y-6 custom-scrollbar bg-[url('https://www.transparenttextures.com/patterns/wood-pattern.png')]">
          
          {/* TAB: Common Room */}
          {activeTab === 'common-room' && (
            <>
              <div className="text-center text-parchment-400 text-sm italic mb-6">
                "Words are, in my not-so-humble opinion, our most inexhaustible source of magic."
              </div>

              {posts.map((post, idx) => (
                <div key={idx} className="bg-black/30 border border-parchment-800/50 p-4 rounded-lg hover:border-parchment-400/50 transition-colors">
                  <div className="flex justify-between items-start mb-2">
                    <div className="flex items-center gap-2">
                      <div className={`p-1 rounded-full bg-white/5 ${getHouseColor(post.house)}`}>
                        <UserIcon size={16} />
                      </div>
                      <span className={`font-display font-bold text-sm ${getHouseColor(post.house)}`}>
                        {post.user}
                      </span>
                    </div>
                    <span className="text-xs text-parchment-400/60 font-serif">{post.time}</span>
                  </div>
                  <p className="text-parchment-200 font-serif leading-relaxed mb-3">
                    {post.text}
                  </p>
                  <div className="flex items-center gap-4 text-xs text-parchment-400">
                    <button className="flex items-center gap-1 hover:text-red-400 transition-colors">
                      <Heart size={14} /> {post.likes}
                    </button>
                    <button className="hover:text-parchment-200 transition-colors">
                      Reply
                    </button>
                  </div>
                </div>
              ))}

              <div className="text-center pt-8">
                <Button variant="secondary" className="text-sm opacity-50 cursor-not-allowed">
                  Owls are currently sleeping (Post new message)
                </Button>
              </div>
            </>
          )}

          {/* TAB: Registry */}
          {activeTab === 'registry' && (
             <div className="animate-fadeIn">
               <div className="bg-parchment-900/40 border border-parchment-800 p-4 rounded flex items-center gap-3 text-parchment-200 mb-6">
                 <Users className="shrink-0 text-parchment-400" />
                 <div>
                   <h3 className="font-display font-bold text-sm">School Enrollment Scroll</h3>
                   <p className="text-xs opacity-70">A list of all wizards and witches currently roaming the halls.</p>
                 </div>
               </div>

               {loadingUsers ? (
                 <div className="text-center py-10 text-parchment-400 animate-pulse flex flex-col items-center gap-2">
                    <Scroll className="animate-bounce opacity-50" />
                    <span>Summoning names from the Goblet of Fire...</span>
                 </div>
               ) : (
                 <div className="overflow-hidden rounded-lg border border-parchment-800 bg-black/20">
                   <table className="w-full text-left text-sm text-parchment-200">
                     <thead className="bg-black/40 font-display uppercase tracking-wider text-parchment-400 border-b border-parchment-800">
                       <tr>
                         <th className="p-4">Wizard Name</th>
                         <th className="p-4">Owl Address (Email)</th>
                         <th className="p-4">Last Seen</th>
                       </tr>
                     </thead>
                     <tbody className="divide-y divide-parchment-800/30">
                       {registeredUsers.length > 0 ? registeredUsers.map((u, i) => (
                         <tr key={i} className={`hover:bg-white/5 transition-colors ${u.email === user.email ? 'bg-parchment-400/10' : ''}`}>
                           <td className="p-4 font-bold font-display text-parchment-100">
                              {extractName(u.email)}
                              {u.email === user.email && <span className="ml-2 text-[10px] bg-parchment-800 px-1 rounded text-parchment-200">YOU</span>}
                           </td>
                           <td className="p-4 opacity-70 font-serif italic">{u.email}</td>
                           <td className="p-4 opacity-60 font-mono text-xs">
                             {u.lastSeen?.seconds 
                               ? new Date(u.lastSeen.seconds * 1000).toLocaleString() 
                               : 'Unknown'}
                           </td>
                         </tr>
                       )) : (
                         <tr>
                           <td colSpan={3} className="p-8 text-center italic opacity-50">
                             The parchment is blank... (No students found)
                           </td>
                         </tr>
                       )}
                     </tbody>
                   </table>
                 </div>
               )}
               
               <p className="mt-4 text-center text-xs text-parchment-400/50 italic">
                 Total Students Enrolled: {registeredUsers.length}
               </p>
             </div>
          )}
        </div>
      </div>
    </div>
  );
};