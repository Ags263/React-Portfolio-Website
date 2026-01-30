import React, { useState, useEffect } from 'react';
import { Briefcase, Calendar, MapPin, TrendingUp, Heart, Lightbulb, Award, ChevronDown, Star } from 'lucide-react';
import { client } from '../../client';
import { AppWrap } from '../../wrapper';
import './Experience.scss';

const Experience = () => {
  const [experiences, setExperiences] = useState([]);
  const [selectedExp, setSelectedExp] = useState(null);
  const [activeTab, setActiveTab] = useState('story');
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const query = `*[_type == "experiences"] | order(startDate desc){
      _id,
      company,
      role,
      location,
      duration,
      type,
      story,
      achievements,
      skills,
      favoriteMemory,
      lessonLearned,
      color,
      isCurrent
    }`;

    client.fetch(query)
      .then((data) => {
        if (data && data.length > 0) {
          setExperiences(data);
        }
        setIsLoading(false);
      })
      .catch((error) => {
        console.error('Error fetching experiences:', error);
        setIsLoading(false);
      });
  }, []);

  const getIcon = (tab) => {
    switch(tab) {
      case 'story': return <Briefcase size={16} />;
      case 'achievements': return <Award size={16} />;
      case 'lessons': return <Lightbulb size={16} />;
      case 'memories': return <Heart size={16} />;
      default: return null;
    }
  };

  if (isLoading) {
    return (
      <div style={{ width: '100%', minHeight: '100vh', background: 'var(rgb(167, 196, 219))', padding: '80px 20px', position: 'relative' }}>
        <div style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '24px',
          minHeight: '60vh'
        }}>
          <div style={{
            width: '60px',
            height: '60px',
            border: '4px solid rgba(102, 126, 234, 0.2)',
            borderTop: '4px solid #667eea',
            borderRadius: '50%',
            animation: 'spin 1s linear infinite'
          }} />
          <p style={{
            fontSize: '18px',
            color: 'rgba(12, 11, 11, 0.6)',
            fontWeight: '500'
          }}>Loading my journey...</p>
        </div>
        <style>{`
          @keyframes spin {
            from { transform: rotate(0deg); }
            to { transform: rotate(360deg); }
          }
        `}</style>
      </div>
    );
  }

  if (!experiences || experiences.length === 0) {
    return (
      <div style={{ width: '100%', minHeight: '100vh', background: 'var(rgb(167, 196, 219))', padding: '80px 20px', position: 'relative' }}>
        <h1 style={{
          fontSize: 'clamp(2.5rem, 5vw, 4rem)',
          fontWeight: '800',
          background: 'linear-gradient(45deg, #0c0b0bff, rgba(77, 11, 11, 0.7))',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          backgroundClip: 'text',
          textAlign: 'center',
          marginBottom: '60px'
        }}>My Journey</h1>
        <div style={{
          textAlign: 'center',
          padding: '60px 20px',
          color: 'rgba(12, 11, 11, 0.6)'
        }}>
          <p style={{ fontSize: '18px' }}>No experiences found. Add some in your Sanity CMS!</p>
        </div>
      </div>
    );
  }

  return (
    <div style={{ width: '100%', background: 'var(rgb(167, 196, 219))', padding: 'clamp(40px, 8vw, 80px) clamp(16px, 5vw, 20px)', position: 'relative' }}>
      {/* Background Elements */}
      <div style={{
        position: 'absolute',
        top: '10%',
        left: '5%',
        width: 'clamp(120px, 25vw, 200px)',
        height: 'clamp(120px, 25vw, 200px)',
        background: 'rgba(102, 126, 234, 0.05)',
        borderRadius: '50%',
        filter: 'blur(40px)',
        animation: 'float 6s ease-in-out infinite'
      }} />
      <div style={{
        position: 'absolute',
        bottom: '10%',
        right: '5%',
        width: 'clamp(150px, 35vw, 300px)',
        height: 'clamp(150px, 35vw, 300px)',
        background: 'rgba(102, 126, 234, 0.03)',
        borderRadius: '50%',
        filter: 'blur(60px)',
        animation: 'float 8s ease-in-out infinite reverse'
      }} />

      <div style={{ maxWidth: '1000px', margin: '0 auto', position: 'relative', zIndex: 1 }}>
        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: 'clamp(40px, 8vw, 60px)', animation: 'fadeInUp 0.8s ease' }}>
          <h1 style={{
            fontSize: 'clamp(2rem, 5vw, 4rem)',
            fontWeight: '800',
            background: 'linear-gradient(45deg, #0c0b0bff, rgba(77, 11, 11, 0.7))',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
            margin: '0 0 12px 0'
          }}>My Journey</h1>
          <p style={{
            fontSize: 'clamp(14px, 3.5vw, 18px)',
            color: 'rgba(12, 3, 3, 0.8)',
            maxWidth: '600px',
            margin: '0 auto',
            lineHeight: '1.6',
            padding: '0 12px'
          }}>
            Every company taught me something valuable. Click on each experience to dive into the story.
          </p>
        </div>

        {/* Timeline */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 'clamp(28px, 6vw, 48px)', animation: 'fadeInUp 0.8s ease 0.2s both' }}>
          {experiences.map((exp, index) => (
            <div key={exp._id} style={{ animationDelay: `${index * 0.1}s` }}>
              <div
                style={{
                  background: `linear-gradient(135deg, ${exp.color || '#667eea'}12 0%, ${exp.color || '#764ba2'}08 100%)`,
                  border: `2.5px solid ${exp.color || '#667eea'}40`,
                  borderRadius: '20px',
                  overflow: 'hidden',
                  transition: 'all 0.4s cubic-bezier(0.34, 1.56, 0.64, 1)',
                  cursor: 'pointer',
                  animation: 'fadeInUp 0.6s ease forwards',
                  opacity: 0,
                  animationDelay: `${index * 0.1}s`,
                  position: 'relative',
                  boxShadow: '0 8px 24px rgba(0, 0, 0, 0.06)'
                }}
                onMouseEnter={(e) => {
                  if (selectedExp?._id !== exp._id) {
                    e.currentTarget.style.borderColor = `${exp.color || '#667eea'}70`;
                    e.currentTarget.style.boxShadow = `0 20px 50px ${exp.color || '#667eea'}35`;
                    e.currentTarget.style.transform = 'translateY(-12px) scale(1.01)';
                    e.currentTarget.style.background = `linear-gradient(135deg, ${exp.color || '#667eea'}20 0%, ${exp.color || '#764ba2'}15 100%)`;
                  }
                }}
                onMouseLeave={(e) => {
                  if (selectedExp?._id !== exp._id) {
                    e.currentTarget.style.borderColor = `${exp.color || '#667eea'}40`;
                    e.currentTarget.style.boxShadow = '0 8px 24px rgba(0, 0, 0, 0.06)';
                    e.currentTarget.style.transform = 'translateY(0) scale(1)';
                    e.currentTarget.style.background = `linear-gradient(135deg, ${exp.color || '#667eea'}12 0%, ${exp.color || '#764ba2'}08 100%)`;
                  }
                }}
                onClick={() => setSelectedExp(selectedExp?._id === exp._id ? null : exp)}
              >
                {/* Header Section */}
                <div style={{
                  padding: 'clamp(24px, 6vw, 40px) clamp(20px, 5vw, 40px) clamp(24px, 6vw, 40px) clamp(20px, 5vw, 48px)',
                  borderBottom: selectedExp?._id === exp._id ? `2.5px solid ${exp.color || '#667eea'}30` : 'none',
                  background: selectedExp?._id === exp._id ? `linear-gradient(135deg, ${exp.color || '#667eea'}25 0%, ${exp.color || '#667eea'}12 100%)` : 'transparent',
                  position: 'relative'
                }}>
                  {/* Left Colored Bar */}
                  <div style={{
                    position: 'absolute',
                    left: 0,
                    top: 0,
                    bottom: 0,
                    width: '7px',
                    background: `linear-gradient(180deg, ${exp.color || '#667eea'} 0%, ${exp.color || '#667eea'}60 100%)`,
                    borderRadius: '20px 0 0 0'
                  }} />
                  <div style={{
                    display: 'flex',
                    alignItems: 'flex-start',
                    justifyContent: 'space-between',
                    gap: '12px',
                    flexWrap: 'wrap'
                  }}>
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div style={{ display: 'flex', alignItems: 'flex-start', gap: 'clamp(10px, 3vw, 16px)', marginBottom: 'clamp(10px, 2vw, 14px)', flexWrap: 'wrap' }}>
                        <div style={{
                          width: 'clamp(48px, 12vw, 64px)',
                          height: 'clamp(48px, 12vw, 64px)',
                          background: `linear-gradient(135deg, ${exp.color || '#667eea'} 0%, ${exp.color || '#764ba2'} 100%)`,
                          borderRadius: '14px',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          color: 'white',
                          fontSize: 'clamp(20px, 5vw, 32px)',
                          fontWeight: '800',
                          boxShadow: `0 12px 28px ${exp.color || '#667eea'}40`,
                          flexShrink: 0
                        }}>
                          {exp.company?.charAt(0).toUpperCase()}
                        </div>
                        <div style={{ minWidth: 0 }}>
                          <h3 style={{
                            fontSize: 'clamp(18px, 4.5vw, 28px)',
                            fontWeight: '800',
                            background: `linear-gradient(135deg, ${exp.color || '#667eea'} 0%, ${exp.color || '#764ba2'} 100%)`,
                            WebkitBackgroundClip: 'text',
                            WebkitTextFillColor: 'transparent',
                            backgroundClip: 'text',
                            margin: 0,
                            lineHeight: '1.2',
                            wordBreak: 'break-word'
                          }}>
                            {exp.role}
                          </h3>
                          {exp.isCurrent && (
                            <span style={{
                              background: `linear-gradient(135deg, ${exp.color || '#667eea'} 0%, ${exp.color || '#764ba2'} 100%)`,
                              color: 'white',
                              padding: '4px 10px',
                              borderRadius: '20px',
                              fontSize: '11px',
                              fontWeight: '700',
                              display: 'inline-flex',
                              alignItems: 'center',
                              gap: '4px',
                              marginTop: '4px',
                              boxShadow: `0 6px 16px ${exp.color || '#667eea'}50`,
                              whiteSpace: 'nowrap'
                            }}>
                              <Star size={11} fill="currentColor" />
                              Currently Working
                            </span>
                          )}
                        </div>
                      </div>

                      <div style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '8px',
                        color: exp.color || '#667eea',
                        marginBottom: '12px',
                        fontSize: 'clamp(14px, 3.5vw, 17px)',
                        fontWeight: '700'
                      }}>
                        <Briefcase size={18} style={{ color: exp.color || '#667eea', flexShrink: 0 }} />
                        {exp.company}
                      </div>

                      <div style={{
                        display: 'flex',
                        gap: 'clamp(8px, 2vw, 12px)',
                        fontSize: 'clamp(13px, 3vw, 15px)',
                        color: 'rgba(12, 11, 11, 0.8)',
                        flexWrap: 'wrap',
                        marginBottom: 'clamp(12px, 3vw, 18px)'
                      }}>
                        <span style={{ 
                          display: 'flex', 
                          alignItems: 'center', 
                          gap: '6px',
                          background: `${exp.color || '#667eea'}18`,
                          padding: '6px 10px',
                          borderRadius: '10px',
                          color: exp.color || '#667eea',
                          fontWeight: '600',
                          border: `1.5px solid ${exp.color || '#667eea'}35`,
                          minWidth: 0
                        }}>
                          <span style={{ whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{exp.location}</span>
                        </span>
                        <span style={{ 
                          display: 'flex', 
                          alignItems: 'center', 
                          gap: '6px',
                          background: `${exp.color || '#667eea'}18`,
                          padding: '6px 10px',
                          borderRadius: '10px',
                          color: exp.color || '#667eea',
                          fontWeight: '600',
                          border: `1.5px solid ${exp.color || '#667eea'}35`,
                          minWidth: 0
                        }}>
                          <Calendar size={16} style={{ flexShrink: 0 }} />
                          <span style={{ whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{exp.duration}</span>
                        </span>
                      </div>
                    </div>

                    
                  </div>

                    <p style={{
                      margin: '0',
                      fontSize: 'clamp(14px, 3.5vw, 16px)',
                      color: 'rgba(12, 11, 11, 0.8)',
                      lineHeight: '1.7',
                      fontWeight: '500'
                    }}>
                      {exp.story}
                    </p>
                </div>

                {/* Skills */}
                {exp.skills && exp.skills.length > 0 && (
                  <div style={{ padding: 'clamp(18px, 4vw, 28px) clamp(16px, 4vw, 40px) clamp(24px, 5vw, 40px) clamp(16px, 4vw, 48px)', display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
                    {exp.skills.slice(0, 8).map((skill, i) => (
                      <span
                        key={i}
                        style={{
                          background: `linear-gradient(135deg, ${exp.color || '#667eea'}28 0%, ${exp.color || '#667eea'}18 100%)`,
                          color: exp.color || '#667eea',
                          padding: 'clamp(8px, 2vw, 10px) clamp(12px, 3vw, 18px)',
                          borderRadius: '22px',
                          fontSize: 'clamp(12px, 2.5vw, 14px)',
                          fontWeight: '600',
                          border: `2px solid ${exp.color || '#667eea'}45`,
                          display: 'flex',
                          alignItems: 'center',
                          gap: '4px',
                          transition: 'all 0.3s ease',
                          cursor: 'default'
                        }}
                        onMouseEnter={(e) => {
                          e.currentTarget.style.background = `linear-gradient(135deg, ${exp.color || '#667eea'}40 0%, ${exp.color || '#667eea'}30 100%)`;
                          e.currentTarget.style.transform = 'translateY(-3px)';
                          e.currentTarget.style.boxShadow = `0 8px 16px ${exp.color || '#667eea'}30`;
                        }}
                        onMouseLeave={(e) => {
                          e.currentTarget.style.background = `linear-gradient(135deg, ${exp.color || '#667eea'}28 0%, ${exp.color || '#667eea'}18 100%)`;
                          e.currentTarget.style.transform = 'translateY(0)';
                          e.currentTarget.style.boxShadow = 'none';
                        }}
                      >
                        ✓ {skill}
                      </span>
                    ))}
                    {exp.skills.length > 8 && (
                      <span style={{
                        background: `linear-gradient(135deg, ${exp.color || '#667eea'}28 0%, ${exp.color || '#667eea'}18 100%)`,
                        color: exp.color || '#667eea',
                        padding: 'clamp(8px, 2vw, 10px) clamp(12px, 3vw, 18px)',
                        borderRadius: '22px',
                        fontSize: 'clamp(12px, 2.5vw, 14px)',
                        fontWeight: '600',
                        border: `2px solid ${exp.color || '#667eea'}45`
                      }}>
                        +{exp.skills.length - 8} more
                      </span>
                    )}
                  </div>
                )}

                {/* Expanded Details */}
                {selectedExp?._id === exp._id && (
                  <div style={{ animation: 'slideDown 0.3s ease' }}>
                    {/* Tabs */}
                    <div style={{
                      padding: '0 clamp(16px, 4vw, 40px) 0 clamp(16px, 4vw, 48px)',
                      borderBottom: `2.5px solid ${exp.color || '#24c53c'}25`,
                      display: 'flex',
                      gap: '8px',
                      overflow: 'auto',
                      background: `linear-gradient(135deg, ${exp.color || '#667eea'}08 0%, ${exp.color || '#764ba2'}04 100%)`,
                      WebkitOverflowScrolling: 'touch'
                    }}>
                      {['story', 'achievements', 'lessons', 'memories'].map((tab) => (
                        <button
                          key={tab}
                          onClick={(e) => {
                            e.stopPropagation();
                            setActiveTab(tab);
                          }}
                          style={{
                            background: 'none',
                            border: 'none',
                            padding: '14px 0',
                            marginRight: 'clamp(12px, 3vw, 24px)',
                            color: activeTab === tab ? exp.color || '#667eea' : 'rgba(12, 11, 11, 0.45)',
                            fontSize: 'clamp(13px, 2.5vw, 15px)',
                            fontWeight: activeTab === tab ? '700' : '600',
                            cursor: 'pointer',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '6px',
                            transition: 'all 0.3s ease',
                            borderBottom: activeTab === tab ? `3.5px solid ${exp.color || '#667eea'}` : '3.5px solid transparent',
                            position: 'relative',
                            whiteSpace: 'nowrap'
                          }}
                          onMouseEnter={(e) => {
                            if (activeTab !== tab) {
                              e.currentTarget.style.color = 'rgba(12, 11, 11, 0.7)';
                            }
                          }}
                          onMouseLeave={(e) => {
                            if (activeTab !== tab) {
                              e.currentTarget.style.color = 'rgba(12, 11, 11, 0.5)';
                            }
                          }}
                        >
                          {getIcon(tab)}
                          {tab.charAt(0).toUpperCase() + tab.slice(1)}
                        </button>
                      ))}
                    </div>

                    {/* Tab Content */}
                    <div style={{ padding: 'clamp(28px, 6vw, 48px) clamp(16px, 4vw, 40px) clamp(28px, 6vw, 48px) clamp(16px, 4vw, 48px)', background: `linear-gradient(135deg, ${exp.color || '#667eea'}06 0%, ${exp.color || '#764ba2'}03 100%)` }}>
                      {activeTab === 'story' && (
                        <div style={{ animation: 'fadeIn 0.3s ease' }}>
                          <p style={{
                            fontSize: '15px',
                            lineHeight: '1.8',
                            color: 'rgba(12, 11, 11, 0.7)',
                            margin: 0
                          }}>
                            {exp.story}
                          </p>
                        </div>
                      )}

                      {activeTab === 'achievements' && (
                        <div style={{ animation: 'fadeIn 0.3s ease' }}>
                          {exp.achievements && exp.achievements.length > 0 ? (
                            <ul style={{
                              listStyle: 'none',
                              margin: 0,
                              padding: 0,
                              display: 'flex',
                              flexDirection: 'column',
                              gap: 'clamp(12px, 2.5vw, 16px)'
                            }}>
                              {exp.achievements.map((achievement, i) => (
                                <li
                                  key={i}
                                  style={{
                                    display: 'flex',
                                    gap: 'clamp(12px, 3vw, 16px)',
                                    padding: 'clamp(16px, 3vw, 22px) clamp(16px, 3vw, 24px)',
                                    background: `linear-gradient(135deg, ${exp.color || '#667eea'}20 0%, ${exp.color || '#667eea'}12 100%)`,
                                    borderRadius: '14px',
                                    border: `2px solid ${exp.color || '#667eea'}35`,
                                    transition: 'all 0.3s ease',
                                    cursor: 'default'
                                  }}
                                  onMouseEnter={(e) => {
                                    e.currentTarget.style.background = `linear-gradient(135deg, ${exp.color || '#667eea'}30 0%, ${exp.color || '#667eea'}20 100%)`;
                                    e.currentTarget.style.transform = 'translateX(8px)';
                                    e.currentTarget.style.borderColor = `${exp.color || '#667eea'}60`;
                                  }}
                                  onMouseLeave={(e) => {
                                    e.currentTarget.style.background = `linear-gradient(135deg, ${exp.color || '#667eea'}20 0%, ${exp.color || '#667eea'}12 100%)`;
                                    e.currentTarget.style.transform = 'translateX(0)';
                                    e.currentTarget.style.borderColor = `${exp.color || '#667eea'}35`;
                                  }}
                                >
                                  <TrendingUp size={20} style={{ color: exp.color || '#667eea', flexShrink: 0, marginTop: '2px', fontWeight: 'bold' }} />
                                  <span style={{
                                    fontSize: 'clamp(14px, 3vw, 16px)',
                                    lineHeight: '1.6',
                                    color: 'rgba(12, 11, 11, 0.85)',
                                    fontWeight: '500'
                                  }}>
                                    {achievement}
                                  </span>
                                </li>
                              ))}
                            </ul>
                          ) : (
                            <p style={{
                              fontSize: '15px',
                              color: 'rgba(12, 11, 11, 0.5)',
                              fontStyle: 'italic'
                            }}>
                              No achievements listed
                            </p>
                          )}
                        </div>
                      )}

                      {activeTab === 'lessons' && (
                        <div style={{ animation: 'fadeIn 0.3s ease' }}>
                          {exp.lessonLearned ? (
                            <div style={{
                              padding: 'clamp(20px, 4vw, 28px)',
                              background: `linear-gradient(135deg, ${exp.color || '#667eea'}25 0%, ${exp.color || '#667eea'}15 100%)`,
                              borderRadius: '14px',
                              border: `2px solid ${exp.color || '#667eea'}45`,
                              borderLeft: `6px solid ${exp.color || '#667eea'}`,
                              position: 'relative',
                              overflow: 'hidden'
                            }}>
                              <div style={{
                                position: 'absolute',
                                top: '-40px',
                                right: '-40px',
                                width: '150px',
                                height: '150px',
                                background: `${exp.color || '#667eea'}20`,
                                borderRadius: '50%',
                                opacity: 0.6
                              }} />
                              <p style={{
                                fontSize: 'clamp(15px, 3.5vw, 17px)',
                                fontStyle: 'italic',
                                color: 'rgba(12, 11, 11, 0.9)',
                                margin: 0,
                                lineHeight: '1.8',
                                fontWeight: '500',
                                position: 'relative',
                                zIndex: 1
                              }}>
                                💡 "{exp.lessonLearned}"
                              </p>
                            </div>
                          ) : (
                            <p style={{
                              fontSize: '15px',
                              color: 'rgba(12, 11, 11, 0.5)',
                              fontStyle: 'italic'
                            }}>
                              No lesson recorded
                            </p>
                          )}
                        </div>
                      )}

                      {activeTab === 'memories' && (
                        <div style={{ animation: 'fadeIn 0.3s ease' }}>
                          {exp.favoriteMemory ? (
                            <div style={{
                              padding: 'clamp(20px, 4vw, 28px)',
                              background: 'linear-gradient(135deg, rgba(255, 107, 107, 0.25) 0%, rgba(255, 107, 107, 0.15) 100%)',
                              borderRadius: '14px',
                              border: '2px solid rgba(255, 107, 107, 0.45)',
                              borderLeft: '6px solid #ff6b6b',
                              position: 'relative',
                              overflow: 'hidden'
                            }}>
                              <div style={{
                                position: 'absolute',
                                top: '-40px',
                                right: '-40px',
                                width: '150px',
                                height: '150px',
                                background: 'rgba(255, 107, 107, 0.2)',
                                borderRadius: '50%',
                                opacity: 0.6
                              }} />
                              <p style={{
                                fontSize: 'clamp(15px, 3.5vw, 17px)',
                                color: 'rgba(12, 11, 11, 0.9)',
                                margin: 0,
                                lineHeight: '1.8',
                                fontWeight: '500',
                                position: 'relative',
                                zIndex: 1
                              }}>
                                💭 {exp.favoriteMemory}
                              </p>
                            </div>
                          ) : (
                            <p style={{
                              fontSize: '15px',
                              color: 'rgba(12, 11, 11, 0.5)',
                              fontStyle: 'italic'
                            }}>
                              No memory recorded
                            </p>
                          )}
                        </div>
                      )}
                    </div>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>

 
      </div>

      <style>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }

        @keyframes slideDown {
          from {
            opacity: 0;
            transform: translateY(-10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes float {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-20px) rotate(5deg); }
        }

        /* Mobile Responsiveness */
        @media (max-width: 768px) {
          div {
            /* Disable transform animations on mobile for better performance */
            will-change: auto;
          }
        }

        @media (max-width: 480px) {
          /* Optimize animations for mobile */
          @keyframes fadeInUp {
            from {
              opacity: 0;
              transform: translateY(20px);
            }
            to {
              opacity: 1;
              transform: translateY(0);
            }
          }
        }

        /* Touch-friendly button sizing */
        @media (hover: none) and (pointer: coarse) {
          button {
            min-height: 44px;
            min-width: 44px;
          }
        }

        /* Prevent zoom on input focus for iOS */
        input, select, textarea, button {
          font-size: 16px;
        }

        /* Smooth scrolling for tab scrolling */
        div[style*="overflow: auto"] {
          -webkit-overflow-scrolling: touch;
        }
      `}</style>
    </div>
  );
};

export default AppWrap(Experience, 'experience', 'app__whitebg');