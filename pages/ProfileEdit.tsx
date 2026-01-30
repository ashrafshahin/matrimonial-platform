
import React, { useState, useMemo } from 'react';
import { User, SubscriptionTier } from '../types';
import { 
  FiShield, FiSave, FiLock, FiChevronRight, FiChevronLeft, FiCheckCircle, 
  FiUser, FiBriefcase, FiUsers, FiHeart, FiStar, FiZap, FiSmile, FiBook, FiSun, FiActivity,
  FiTarget, FiFileText, FiEye, FiEyeOff
} from 'react-icons/fi';
import { FaCrown, FaUtensils, FaPlane, FaIdCard, FaPassport, FaFilePdf } from 'react-icons/fa';
import { Link } from 'react-router';

interface ProfileEditProps {
  user: User | null;
}

const ProfileEdit: React.FC<ProfileEditProps> = ({ user }) => {
  const [step, setStep] = useState(1);
  const [selectedIdTypes, setSelectedIdTypes] = useState<string[]>(['NID']);
  const [biodataFile, setBiodataFile] = useState<File | null>(null);
  const [showCustomProfession, setShowCustomProfession] = useState(false);
  
  const [formData, setFormData] = useState({
    // Basic (Step 1)
    fullName: user?.name || '',
    gender: '',
    dob: '',
    height: '',
    weight: '',
    maritalStatus: '',
    religion: '',
    sect: '',
    motherTongue: '',
    bloodGroup: '',
    
    // Education (Step 2)
    qualification: '',
    university: '',
    college: '',
    fieldOfStudy: '',
    
    // Career (Step 3)
    profession: '',
    organization: '',
    yearsOfExperience: '',
    annualIncome: '',
    workLocation: '',
    
    // Family (Step 4 - Premium/VIP)
    fatherStatus: '',
    motherStatus: '',
    siblingsCount: '',
    familyStatus: '', 
    familyValues: '', 
    familyLocation: '',
    
    // Lifestyle & Personality (Step 5 - Premium/VIP Detailed)
    diet: '',
    smoking: '',
    drinking: '',
    livingWith: '', 
    willingnessToRelocate: '',
    pets: '', 
    languagesSpoken: '',
    travelInterest: '',
    socialHabits: '',
    personalityType: '',
    about: user?.bio || '',
    
    // Partner Preferences (Step 6 - Premium/VIP Detailed)
    prefAgeMin: '',
    prefAgeMax: '',
    prefHeightMin: '',
    prefHeightMax: '',
    prefReligion: '',
    prefSect: '',
    prefEducation: '',
    prefProfession: '',
    prefLocation: '',
    prefMaritalStatus: '',
    prefDiet: '',
    prefIncomeMin: '',
    prefLanguage: '',
    
    // Verification (Step 7)
    verificationBio: '',
    biodataPrivacy: user?.biodataPrivacy || 'PERMISSION_ONLY',
  });

  if (!user) return null;

  const isVip = user.subscription === SubscriptionTier.VIP;
  const isPremium = user.subscription === SubscriptionTier.PREMIUM || isVip;

  const totalSteps = 7;
  const currentStepProgress = (step / totalSteps) * 100;

  const completeness = useMemo(() => {
    const fields = Object.values(formData);
    const filled = fields.filter(v => v !== '' && v !== null && v !== undefined).length;
    return Math.round((filled / fields.length) * 100);
  }, [formData]);

  const getStrengthLabel = (pct: number) => {
    if (pct < 25) return { label: 'Incomplete', color: 'text-neutral-500' };
    if (pct < 55) return { label: 'Standard', color: 'text-amber-600' };
    if (pct < 85) return { label: 'Premium Circle', color: 'text-amber-500' };
    return { label: 'Golden Verified Elite', color: 'text-amber-400' };
  };

  const strength = getStrengthLabel(completeness);

  const handleNext = () => setStep(s => Math.min(s + 1, totalSteps));
  const handlePrev = () => setStep(s => Math.max(s - 1, 1));

  const steps = [
    { id: 1, label: 'Personal', icon: <FiUser /> },
    { id: 2, label: 'Edu', icon: <FiBook /> },
    { id: 3, label: 'Career', icon: <FiBriefcase /> },
    { id: 4, label: 'Family', icon: <FiUsers /> },
    { id: 5, label: 'Lifestyle', icon: <FiZap /> },
    { id: 6, label: 'Preferences', icon: <FiTarget /> },
    { id: 7, label: 'Verify', icon: <FiShield /> },
  ];

  const updateField = (field: string, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const toggleIdType = (type: string) => {
    setSelectedIdTypes(prev => 
      prev.includes(type) 
        ? (prev.length > 1 ? prev.filter(t => t !== type) : prev) 
        : [...prev, type]
    );
  };

  const handleBiodataUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setBiodataFile(e.target.files[0]);
    }
  };

  const LockedFeature = ({ title, description }: { title: string, description: string }) => (
    <div className="absolute inset-0 z-20 flex flex-col items-center justify-center bg-[#0a0a0a]/90 backdrop-blur-md rounded-[2.5rem] p-10 text-center border border-amber-500/20">
      <div className="w-20 h-20 bg-amber-500 rounded-full flex items-center justify-center mb-6 shadow-[0_0_30px_rgba(212,175,55,0.4)]">
        <FiLock size={36} className="text-black" />
      </div>
      <h3 className="text-2xl font-serif font-bold text-white mb-3 italic">{title}</h3>
      <p className="text-neutral-400 text-sm max-w-sm mb-10 leading-relaxed">
        {description}
      </p>
      <Link to="/pricing" className="gold-gradient text-black font-black px-12 py-4 rounded-2xl hover:scale-105 transition-all shadow-xl shadow-amber-500/20 flex items-center gap-2">
        <FaCrown /> Upgrade to Unlock
      </Link>
    </div>
  );

  const professions = [
    "Doctor", "Engineer", "Architect", "Lawyer", "Business Owner", 
    "Corporate Professional", "Academician", "Government Service", 
    "Artist/Creative", "Software Developer", "Pilot", "Chartered Accountant"
  ];

  return (
    <div className="max-w-6xl mx-auto px-4 py-8 md:py-16">
      <div className="mb-12 md:mb-16">
        <div className="flex flex-col lg:flex-row justify-between items-end gap-6 mb-10">
          <div className="w-full lg:w-auto">
            <h1 className="text-4xl md:text-5xl font-serif font-bold text-white mb-3 italic tracking-tight">Curate Your <span className="gold-text italic">Identity</span></h1>
            <p className="text-neutral-500 text-base md:text-lg">Detailed profiling ensures your search for a lifelong partner is as precise as it is elite.</p>
          </div>
          
          <div className="w-full lg:w-auto flex flex-col items-end gap-4">
            <div className="text-right">
              <span className="text-[10px] font-black gold-text uppercase tracking-[0.3em] font-serif italic">Step {step} of {totalSteps}</span>
              <div className="w-48 md:w-64 h-2 bg-neutral-900 rounded-full mt-2 overflow-hidden border border-neutral-800 p-[1px]">
                <div className="h-full gold-gradient rounded-full transition-all duration-700 ease-in-out" style={{ width: `${currentStepProgress}%` }}></div>
              </div>
            </div>
            
            <div className="w-full lg:w-64 bg-neutral-900/50 border border-amber-500/10 p-4 rounded-2xl flex flex-col gap-2">
              <div className="flex justify-between items-center">
                <div className="flex items-center gap-2">
                  <FiActivity size={14} className={strength.color} />
                  <span className={`text-[10px] font-black uppercase tracking-widest ${strength.color}`}>{strength.label}</span>
                </div>
                <span className="text-sm font-serif font-bold gold-text italic">{completeness}%</span>
              </div>
              <div className="w-full h-1 bg-black rounded-full overflow-hidden">
                <div className="h-full gold-gradient transition-all duration-1000" style={{ width: `${completeness}%` }}></div>
              </div>
              <p className="text-[9px] text-neutral-600 italic font-medium">Higher strength increases match compatibility scores.</p>
            </div>
          </div>
        </div>

        <div className="hidden md:flex justify-between items-center relative px-6 mt-16">
          <div className="absolute top-1/2 left-0 right-0 h-px bg-neutral-800 -z-10"></div>
          {steps.map((s) => (
            <div key={s.id} className="flex flex-col items-center gap-3 group cursor-pointer" onClick={() => setStep(s.id)}>
              <div className={`w-14 h-14 rounded-full flex items-center justify-center transition-all border-2 ${
                step >= s.id ? 'gold-gradient text-black border-transparent shadow-[0_0_25px_rgba(212,175,55,0.4)]' : 'bg-black border-neutral-800 text-neutral-600'
              }`}>
                {React.cloneElement(s.icon as React.ReactElement<any>, { size: 24 })}
              </div>
              <span className={`text-[10px] font-bold uppercase tracking-[0.25em] ${step >= s.id ? 'text-amber-500' : 'text-neutral-600'}`}>{s.label}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-[#0c0c0c] border border-amber-900/30 rounded-[2.5rem] md:rounded-[3.5rem] overflow-hidden shadow-[0_40px_100px_rgba(0,0,0,0.8)] relative min-h-[600px]">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] gold-gradient opacity-[0.03] rounded-full translate-x-1/2 -translate-y-1/2 pointer-events-none"></div>
        
        <div className="p-8 md:p-20 relative z-10 h-full">
          <form className="space-y-10 md:space-y-14 h-full" onSubmit={(e) => e.preventDefault()}>
            
            {step === 1 && (
              <div className="animate-fade-in space-y-8 md:space-y-12">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-10">
                  <div className="space-y-4">
                    <label className="text-xs font-bold text-neutral-500 uppercase tracking-widest flex items-center gap-2"><FiUser className="text-amber-600" /> Full Name</label>
                    <input type="text" value={formData.fullName} onChange={e => updateField('fullName', e.target.value)} className="form-input" placeholder="Legal Name" />
                  </div>
                  <div className="space-y-4">
                    <label className="text-xs font-bold text-neutral-500 uppercase tracking-widest flex items-center gap-2"><FiCheckCircle className="text-amber-600" /> Gender</label>
                    <select className="form-input" value={formData.gender} onChange={e => updateField('gender', e.target.value)}>
                      <option value="">Select</option>
                      <option value="male">Male</option>
                      <option value="female">Female</option>
                    </select>
                  </div>
                  <div className="space-y-4">
                    <label className="text-xs font-bold text-neutral-500 uppercase tracking-widest flex items-center gap-2"><FiStar className="text-amber-600" /> Date of Birth</label>
                    <input type="date" value={formData.dob} onChange={e => updateField('dob', e.target.value)} className="form-input" />
                  </div>
                  <div className="space-y-4">
                    <label className="text-xs font-bold text-neutral-500 uppercase tracking-widest flex items-center gap-2"><FiSun className="text-amber-600" /> Religion</label>
                    <input type="text" className="form-input" placeholder="e.g. Islam" value={formData.religion} onChange={e => updateField('religion', e.target.value)} />
                  </div>
                  <div className="space-y-4">
                    <label className="text-xs font-bold text-neutral-500 uppercase tracking-widest">Sect</label>
                    <input type="text" className="form-input" placeholder="e.g. Sunni" value={formData.sect} onChange={e => updateField('sect', e.target.value)} />
                  </div>
                  <div className="space-y-4">
                    <label className="text-xs font-bold text-neutral-500 uppercase tracking-widest">Mother Tongue</label>
                    <input type="text" className="form-input" placeholder="e.g. Bengali" value={formData.motherTongue} onChange={e => updateField('motherTongue', e.target.value)} />
                  </div>
                </div>
              </div>
            )}

            {step === 2 && (
              <div className="animate-fade-in space-y-12">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                  <div className="space-y-4">
                    <label className="text-xs font-bold text-neutral-500 uppercase tracking-widest flex items-center gap-2"><FiBook className="text-amber-600" /> Qualification</label>
                    <input type="text" value={formData.qualification} onChange={e => updateField('qualification', e.target.value)} className="form-input" placeholder="Highest Degree" />
                  </div>
                  <div className="space-y-4">
                    <label className="text-xs font-bold text-neutral-500 uppercase tracking-widest">Field of Study</label>
                    <input type="text" value={formData.fieldOfStudy} onChange={e => updateField('fieldOfStudy', e.target.value)} className="form-input" placeholder="e.g. Architecture" />
                  </div>
                  <div className="space-y-4">
                    <label className="text-xs font-bold text-neutral-500 uppercase tracking-widest">University</label>
                    <input type="text" value={formData.university} onChange={e => updateField('university', e.target.value)} className="form-input" placeholder="e.g. BUET" />
                  </div>
                </div>
              </div>
            )}

            {step === 3 && (
              <div className="animate-fade-in space-y-12">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
                  <div className="space-y-4">
                    <label className="text-xs font-bold text-neutral-500 uppercase tracking-widest flex items-center gap-2"><FiBriefcase className="text-amber-600" /> Profession</label>
                    <input type="text" value={formData.profession} onChange={e => updateField('profession', e.target.value)} className="form-input" placeholder="Occupation" />
                  </div>
                  <div className="space-y-4">
                    <label className="text-xs font-bold text-neutral-500 uppercase tracking-widest">Annual Income</label>
                    <input type="text" value={formData.annualIncome} onChange={e => updateField('annualIncome', e.target.value)} className="form-input" placeholder="e.g. 15L BDT" />
                  </div>
                </div>
              </div>
            )}

            {step === 4 && (
              <div className="relative animate-fade-in min-h-[450px]">
                {!isPremium && (
                  <LockedFeature 
                    title="Ancestral Roots & Family" 
                    description="Verified family backgrounds are exclusive to our elite members to ensure a perfect values-based alliance." 
                  />
                )}
                <div className={`space-y-12 ${!isPremium ? 'opacity-20 blur-md pointer-events-none' : ''}`}>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
                    <div className="space-y-4">
                      <label className="text-xs font-bold text-neutral-500 uppercase tracking-widest flex items-center gap-2"><FiUsers className="text-amber-600" /> Father's Status</label>
                      <input type="text" value={formData.fatherStatus} onChange={e => updateField('fatherStatus', e.target.value)} className="form-input" placeholder="Profession/Retired" />
                    </div>
                    <div className="space-y-4">
                      <label className="text-xs font-bold text-neutral-500 uppercase tracking-widest">Mother's Status</label>
                      <input type="text" value={formData.motherStatus} onChange={e => updateField('motherStatus', e.target.value)} className="form-input" placeholder="Profession/Homemaker" />
                    </div>
                    <div className="space-y-4">
                      <label className="text-xs font-bold text-neutral-500 uppercase tracking-widest">Family Values</label>
                      <select className="form-input" value={formData.familyValues} onChange={e => updateField('familyValues', e.target.value)}>
                        <option value="">Select Values</option>
                        <option value="traditional">Traditional</option>
                        <option value="moderate">Moderate</option>
                        <option value="liberal">Liberal</option>
                      </select>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {step === 5 && (
              <div className="relative animate-fade-in min-h-[450px]">
                {!isPremium && (
                  <LockedFeature 
                    title="Lifestyle & Character Insights" 
                    description="Detailed insights into dietary choices, habits, and in-depth personality traits are exclusive to our Premium circle." 
                  />
                )}
                <div className={`space-y-12 ${!isPremium ? 'opacity-20 blur-md pointer-events-none' : ''}`}>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-10">
                    <div className="space-y-4">
                      <label className="text-xs font-bold text-neutral-500 uppercase tracking-widest flex items-center gap-2"><FiZap className="text-amber-600" /> Social Habits</label>
                      <select className="form-input" value={formData.socialHabits} onChange={e => updateField('socialHabits', e.target.value)}>
                        <option value="">Select</option>
                        <option value="introvert">Introvert / Reserved</option>
                        <option value="extrovert">Extrovert / Social</option>
                        <option value="ambivert">Ambivert</option>
                      </select>
                    </div>
                    <div className="space-y-4">
                      <label className="text-xs font-bold text-neutral-500 uppercase tracking-widest flex items-center gap-2"><FaUtensils className="text-amber-600" /> Dietary Choices</label>
                      <select className="form-input" value={formData.diet} onChange={e => updateField('diet', e.target.value)}>
                        <option value="">Select</option>
                        <option value="halal">Strictly Halal</option>
                        <option value="veg">Vegetarian</option>
                        <option value="nonveg">Non-Vegetarian</option>
                      </select>
                    </div>
                    <div className="space-y-4">
                      <label className="text-xs font-bold text-neutral-500 uppercase tracking-widest flex items-center gap-2"><FaPlane className="text-amber-600" /> Travel Inclination</label>
                      <select className="form-input" value={formData.travelInterest} onChange={e => updateField('travelInterest', e.target.value)}>
                        <option value="">Select</option>
                        <option value="high">Frequent Explorer</option>
                        <option value="moderate">Occasional Vacations</option>
                        <option value="none">Homebody</option>
                      </select>
                    </div>
                  </div>
                  <div className="space-y-4">
                    <label className="text-xs font-bold text-neutral-500 uppercase tracking-widest flex items-center gap-2"><FiSmile className="text-amber-600" /> Detailed Self-Narrative</label>
                    <textarea rows={6} className="form-input text-lg leading-relaxed py-6" placeholder="Express your values, life goals, and the legacy you wish to build..." value={formData.about} onChange={e => updateField('about', e.target.value)}></textarea>
                  </div>
                </div>
              </div>
            )}

            {step === 6 && (
              <div className="relative animate-fade-in min-h-[500px]">
                {!isPremium && (
                  <LockedFeature 
                    title="Bespoke Matching Parameters" 
                    description="Our elite matchmaker algorithm uses granular filters like career trajectory, height ranges, and diet to find your perfect union." 
                  />
                )}
                <div className={`space-y-12 ${!isPremium ? 'opacity-20 blur-md pointer-events-none' : ''}`}>
                  <div className="pb-8 border-b border-neutral-900 flex justify-between items-end">
                    <div>
                      <h3 className="text-2xl font-serif font-bold text-white mb-2 italic">Define Your Ideal Match</h3>
                      <p className="text-sm text-neutral-500 font-light">Set specific criteria for age, height, education, and lifestyle.</p>
                    </div>
                    <div className="bg-amber-500/10 px-4 py-2 rounded-xl border border-amber-500/20">
                      <span className="text-[10px] font-black gold-text uppercase tracking-widest">Premium Search Logic Active</span>
                    </div>
                  </div>

                  <div className="space-y-12">
                    <div className="space-y-8">
                      <div className="flex items-center gap-3">
                        <FiUser className="text-amber-500" />
                        <h4 className="text-sm font-bold text-neutral-400 uppercase tracking-[0.2em]">Physical & Demographic</h4>
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
                        <div className="space-y-4">
                          <label className="text-xs font-bold text-neutral-600 uppercase tracking-widest">Target Age Range</label>
                          <div className="flex gap-3 items-center">
                            <input type="number" placeholder="Min" className="form-input" value={formData.prefAgeMin} onChange={e => updateField('prefAgeMin', e.target.value)} />
                            <span className="text-neutral-700 font-bold">-</span>
                            <input type="number" placeholder="Max" className="form-input" value={formData.prefAgeMax} onChange={e => updateField('prefAgeMax', e.target.value)} />
                          </div>
                        </div>
                        <div className="space-y-4">
                          <label className="text-xs font-bold text-neutral-600 uppercase tracking-widest">Height Preference</label>
                          <div className="flex gap-3 items-center">
                            <input type="text" placeholder="Min" className="form-input" value={formData.prefHeightMin} onChange={e => updateField('prefHeightMin', e.target.value)} />
                            <input type="text" placeholder="Max" className="form-input" value={formData.prefHeightMax} onChange={e => updateField('prefHeightMax', e.target.value)} />
                          </div>
                        </div>
                        <div className="space-y-4">
                          <label className="text-xs font-bold text-neutral-600 uppercase tracking-widest">Marital Status</label>
                          <select className="form-input" value={formData.prefMaritalStatus} onChange={e => updateField('prefMaritalStatus', e.target.value)}>
                            <option value="any">Any Status</option>
                            <option value="never">Never Married</option>
                            <option value="divorced">Divorced</option>
                            <option value="widowed">Widowed</option>
                          </select>
                        </div>
                        
                        {/* Preferred Occupation Field */}
                        <div className="space-y-4">
                          <label className="text-xs font-bold text-neutral-600 uppercase tracking-widest flex items-center gap-2">
                            <FiBriefcase className="text-amber-500" /> Preferred Occupation
                          </label>
                          <select 
                            className="form-input" 
                            value={showCustomProfession ? 'Other' : formData.prefProfession} 
                            onChange={e => {
                              if (e.target.value === 'Other') {
                                setShowCustomProfession(true);
                                updateField('prefProfession', '');
                              } else {
                                setShowCustomProfession(false);
                                updateField('prefProfession', e.target.value);
                              }
                            }}
                          >
                            <option value="">Any Occupation</option>
                            {professions.map(p => (
                              <option key={p} value={p}>{p}</option>
                            ))}
                            <option value="Other">Other (Custom)</option>
                          </select>
                          {showCustomProfession && (
                            <input 
                              type="text" 
                              className="form-input mt-3 animate-fade-in" 
                              placeholder="Enter custom occupation..." 
                              value={formData.prefProfession} 
                              onChange={e => updateField('prefProfession', e.target.value)} 
                            />
                          )}
                        </div>

                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {step === 7 && (
              <div className="animate-fade-in space-y-12 md:space-y-16">
                <div className="bg-amber-500/5 border border-amber-500/20 p-8 md:p-12 rounded-[2rem] md:rounded-[3.5rem] flex flex-col md:flex-row gap-8 items-center md:items-start">
                   <div className="p-6 bg-amber-500/10 rounded-[2rem] border border-amber-500/20 shadow-xl shadow-amber-500/5">
                      <FiShield size={48} className="text-amber-500" />
                   </div>
                   <div className="text-center md:text-left">
                     <h3 className="text-2xl md:text-3xl font-serif font-bold text-white mb-3 italic">Identity & Verification Center</h3>
                     <p className="text-sm md:text-base text-neutral-400 leading-relaxed max-w-2xl">
                       Verification is the final gateway to the Shadi Gold ecosystem. Providing multiple forms of identification significantly increases your "Elite Score" and trust badge tier.
                       <strong> Your private documents are encrypted via AES-256 and manually audited by senior relationship managers.</strong>
                     </p>
                   </div>
                </div>

                <div className="space-y-20">
                  {/* Premium Bio-data Section */}
                  <div className="relative">
                    {!isPremium && (
                      <LockedFeature 
                        title="Premium Bio-data Vault" 
                        description="Uploading and sharing a professional bio-data PDF is an exclusive feature for verified Premium and VIP members." 
                      />
                    )}
                    <div className={`space-y-10 ${!isPremium ? 'opacity-20 blur-md pointer-events-none' : ''}`}>
                      <div className="text-center">
                        <label className="text-xs font-black text-neutral-600 uppercase tracking-[0.4em] mb-2 block">Elite Bio-data Document</label>
                        <div className="w-16 h-px gold-gradient mx-auto mb-4"></div>
                        <p className="text-[10px] text-neutral-500 font-bold uppercase tracking-widest">Securely store your official bio-data for elite match exchanges</p>
                      </div>

                      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
                        {/* Upload Zone */}
                        <div className="group relative">
                            <div className="absolute -inset-0.5 bg-gradient-to-r from-amber-500/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity rounded-[3rem] blur-xl"></div>
                            <div className="relative border-2 border-dashed border-neutral-800 rounded-[3rem] p-12 text-center hover:border-amber-500/30 transition-all bg-neutral-900/10 cursor-pointer h-full flex flex-col justify-center">
                              <FaFilePdf size={48} className={`mx-auto mb-6 transition-all duration-500 ${biodataFile ? 'text-amber-500' : 'text-neutral-700 group-hover:text-amber-500'}`} />
                              <h4 className="text-lg font-serif font-bold text-white mb-2 italic">{biodataFile ? biodataFile.name : 'Professional Bio-data (PDF)'}</h4>
                              <p className="text-[9px] text-neutral-500 uppercase tracking-widest mb-8 font-bold">Encrypted Storage Active</p>
                              <label className="inline-flex items-center gap-3 bg-neutral-800 text-amber-500 px-8 py-3 rounded-2xl font-black text-[9px] uppercase tracking-widest border border-amber-500/10 hover:bg-neutral-700 transition-all shadow-xl cursor-pointer mx-auto">
                                {biodataFile ? 'Change Document' : 'Select Document'}
                                <input type="file" accept=".pdf" className="hidden" onChange={handleBiodataUpload} />
                              </label>
                            </div>
                        </div>

                        {/* Privacy Controls */}
                        <div className="bg-neutral-900/30 border border-neutral-800 rounded-[3rem] p-10 flex flex-col justify-between">
                          <div className="space-y-6">
                            <div className="flex items-center gap-3">
                              <FiLock className="text-amber-500" />
                              <h4 className="text-sm font-bold text-white uppercase tracking-widest">Biodata Privacy Logic</h4>
                            </div>
                            <p className="text-xs text-neutral-500 leading-relaxed">Control how your bio-data is accessed by other members of the Elite Circle.</p>
                          </div>

                          <div className="space-y-4 mt-8">
                            <button 
                              type="button"
                              onClick={() => updateField('biodataPrivacy', 'PUBLIC_PREMIUM')}
                              className={`w-full flex items-center justify-between p-5 rounded-2xl border transition-all ${formData.biodataPrivacy === 'PUBLIC_PREMIUM' ? 'bg-amber-500/10 border-amber-500/30 text-amber-500' : 'bg-black/40 border-neutral-800 text-neutral-500 hover:border-neutral-700'}`}
                            >
                              <div className="flex items-center gap-4">
                                <FiEye size={18} />
                                <div className="text-left">
                                  <span className="text-[10px] font-black uppercase tracking-widest block">Public to Premium</span>
                                  <span className="text-[8px] opacity-70">Visible to all verified premium members</span>
                                </div>
                              </div>
                              {formData.biodataPrivacy === 'PUBLIC_PREMIUM' && <FiCheckCircle size={16} />}
                            </button>

                            <button 
                              type="button"
                              onClick={() => updateField('biodataPrivacy', 'PERMISSION_ONLY')}
                              className={`w-full flex items-center justify-between p-5 rounded-2xl border transition-all ${formData.biodataPrivacy === 'PERMISSION_ONLY' ? 'bg-amber-500/10 border-amber-500/30 text-amber-500' : 'bg-black/40 border-neutral-800 text-neutral-500 hover:border-neutral-700'}`}
                            >
                              <div className="flex items-center gap-4">
                                <FiEyeOff size={18} />
                                <div className="text-left">
                                  <span className="text-[10px] font-black uppercase tracking-widest block">Explicit Permission Only</span>
                                  <span className="text-[8px] opacity-70">Users must request access to download</span>
                                </div>
                              </div>
                              {formData.biodataPrivacy === 'PERMISSION_ONLY' && <FiCheckCircle size={16} />}
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* ID Selection */}
                  <div className="space-y-10">
                    <div className="text-center">
                      <label className="text-xs font-black text-neutral-600 uppercase tracking-[0.4em] mb-2 block">Identity Documents</label>
                    </div>
                    <div className="flex flex-wrap justify-center gap-6">
                      <button 
                        type="button"
                        onClick={() => toggleIdType('NID')}
                        className={`group relative flex flex-col items-center gap-4 px-10 py-10 rounded-[2.5rem] border transition-all duration-500 ${selectedIdTypes.includes('NID') ? 'bg-amber-500/10 border-amber-500/50 shadow-2xl shadow-amber-500/10' : 'bg-neutral-900/50 border-neutral-800 text-neutral-500 hover:border-neutral-700'}`}
                      >
                        <FaIdCard size={32} />
                        <span className="font-black text-[10px] uppercase tracking-widest">National ID</span>
                        {selectedIdTypes.includes('NID') && <FiCheckCircle className="absolute top-4 right-4 text-amber-500" />}
                      </button>
                      <button 
                        type="button"
                        onClick={() => toggleIdType('Passport')}
                        className={`group relative flex flex-col items-center gap-4 px-10 py-10 rounded-[2.5rem] border transition-all duration-500 ${selectedIdTypes.includes('Passport') ? 'bg-amber-500/10 border-amber-500/50 shadow-2xl shadow-amber-500/10' : 'bg-neutral-900/50 border-neutral-800 text-neutral-500 hover:border-neutral-700'}`}
                      >
                        <FaPassport size={32} />
                        <span className="font-black text-[10px] uppercase tracking-widest">Passport</span>
                        {selectedIdTypes.includes('Passport') && <FiCheckCircle className="absolute top-4 right-4 text-amber-500" />}
                      </button>
                    </div>
                  </div>
                  
                  {/* Verification Bio */}
                  <div className="space-y-10 bg-neutral-900/20 p-12 rounded-[3.5rem] border border-neutral-900 shadow-2xl relative group">
                    <div className="relative z-10">
                      <div className="flex items-center gap-4 mb-8">
                         <div className="p-4 bg-amber-500/10 rounded-2xl border border-amber-500/20">
                          <FiFileText className="text-amber-500" size={28} />
                         </div>
                         <div>
                           <h4 className="text-2xl font-serif font-bold italic text-white">Verification Statement</h4>
                         </div>
                      </div>
                      <textarea 
                        rows={6} 
                        className="form-input text-lg leading-relaxed py-8 min-h-[180px] bg-black" 
                        placeholder="Internal statement for Shadi Gold managers..." 
                        value={formData.verificationBio} 
                        onChange={e => updateField('verificationBio', e.target.value)}
                      ></textarea>
                    </div>
                  </div>
                </div>

                <div className="pt-16 flex flex-col items-center">
                  <button className="w-full sm:w-auto gold-gradient text-black px-20 md:px-40 py-6 rounded-[2.5rem] font-black text-xl shadow-[0_25px_80px_rgba(212,175,55,0.4)] hover:scale-[1.03] transition-all uppercase tracking-[0.1em]">
                    Submit For Elite Audit
                  </button>
                  <p className="text-[10px] text-neutral-600 font-black uppercase tracking-[0.25em] mt-10 text-center max-w-sm leading-relaxed">
                    Identity data is protected by AES-256 vault encryption. Shadi Gold takes privacy as our highest priority.
                  </p>
                </div>
              </div>
            )}

            {/* NAV ACTIONS */}
            <div className="pt-20 border-t border-neutral-900 flex flex-col sm:flex-row justify-between items-center gap-8">
              <button 
                type="button" 
                onClick={handlePrev}
                disabled={step === 1}
                className="flex items-center gap-3 px-10 py-5 text-neutral-600 font-bold uppercase tracking-[0.2em] text-[10px] hover:text-white disabled:opacity-0 transition-all font-serif"
              >
                <FiChevronLeft size={22} /> Previous
              </button>
              <div className="flex gap-5 w-full sm:w-auto">
                <button type="button" className="flex-1 sm:flex-none flex items-center justify-center gap-3 px-10 py-5 bg-neutral-900 text-neutral-500 rounded-2xl font-bold uppercase tracking-[0.2em] text-[10px] hover:bg-neutral-800 transition-all border border-neutral-800 font-serif">
                  <FiSave size={18} /> Save Draft
                </button>
                {step < totalSteps && (
                  <button 
                    type="button" 
                    onClick={handleNext}
                    className="flex-1 sm:flex-none flex items-center justify-center gap-3 gold-gradient text-black px-16 py-5 rounded-2xl font-black uppercase tracking-[0.2em] text-[10px] hover:scale-105 transition-all shadow-2xl shadow-amber-500/10 font-serif"
                  >
                    Next Step <FiChevronRight size={22} />
                  </button>
                )}
              </div>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default ProfileEdit;
