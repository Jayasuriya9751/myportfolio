import { 
  Box, 
  Typography, 
  Container,
  alpha,
  useTheme,
  IconButton,
  Card,
  CardContent,
  useMediaQuery,
} from "@mui/material";
import React from 'react';
import { useRef, useState, useEffect } from 'react';
import ChevronLeftIcon from '@mui/icons-material/ChevronLeft';
import ChevronRightIcon from '@mui/icons-material/ChevronRight';
import JavaScriptIcon from '@mui/icons-material/Javascript';
import DeveloperModeIcon from '@mui/icons-material/DeveloperMode';
import HtmlIcon from '@mui/icons-material/Html';
import CssIcon from '@mui/icons-material/Css';
import BrushIcon from '@mui/icons-material/Brush';
import DesignServicesIcon from '@mui/icons-material/DesignServices';
import CodeIcon from '@mui/icons-material/Code';
import TerminalIcon from '@mui/icons-material/Terminal';
import StorageIcon from '@mui/icons-material/Storage';
import SmartphoneIcon from '@mui/icons-material/Smartphone';
import Technical from "../IMG/Technical.jpg";

const Skills = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
  const isTablet = useMediaQuery(theme.breakpoints.down('md'));
  const scrollContainerRef = useRef(null);
  const skillRefs = useRef([]);
  const [showLeftArrow, setShowLeftArrow] = useState(false);
  const [showRightArrow, setShowRightArrow] = useState(true);
  const [scrollPosition, setScrollPosition] = useState(0);
  const [activeSkills, setActiveSkills] = useState([]);

  const skills = [
    {
      name: "JavaScript",
      icon: <JavaScriptIcon sx={{ fontSize: 48 }} />,
      color: "#F7DF1E",
      description: "ES6+, Modern JavaScript, Async/Await"
    },
    {
      name: "React.js",
      icon: <DeveloperModeIcon sx={{ fontSize: 48 }} />,
      color: "#61DAFB",
      bgColor: alpha("#61DAFB", 0.1),
      level: 90,
      description: "Hooks, Context API, React Router"
    },
    {
      name: "React Native",
      icon: <SmartphoneIcon sx={{ fontSize: 48 }} />,
      color: "#61DAFB",
      bgColor: alpha("#61DAFB", 0.1),
      level: 85,
      description: "Cross-platform mobile development"
    },
    // {
    //   name: "Node.js",
    //   icon: <TerminalIcon sx={{ fontSize: 48 }} />,
    //   color: "#339933",
    //   bgColor: alpha("#339933", 0.1),
    //   level: 88,
    //   description: "Server-side JavaScript, REST APIs"
    // },
    // {
    //   name: "Express.js",
    //   icon: <StorageIcon sx={{ fontSize: 48 }} />,
    //   color: "#000000",
    //   bgColor: alpha("#000000", 0.1),
    //   level: 87,
    //   description: "Web framework for Node.js"
    // },
    {
      name: "HTML5",
      icon: <HtmlIcon sx={{ fontSize: 48 }} />,
      color: "#E34F26",
      bgColor: alpha("#E34F26", 0.1),
      level: 98,
      description: "Semantic HTML, Accessibility"
    },
    {
      name: "CSS3",
      icon: <CssIcon sx={{ fontSize: 48 }} />,
      color: "#1572B6",
      bgColor: alpha("#1572B6", 0.1),
      level: 90,
      description: "Flexbox, Grid, Animations"
    },
    {
      name: "Bootstrap",
      icon: <BrushIcon sx={{ fontSize: 48 }} />,
      color: "#7952B3",
      bgColor: alpha("#7952B3", 0.1),
      level: 85,
      description: "Responsive Design, Components"
    },
    {
      name: "Tailwind CSS",
      icon: <DesignServicesIcon sx={{ fontSize: 48 }} />,
      color: "#06B6D4",
      bgColor: alpha("#06B6D4", 0.1),
      level: 88,
      description: "Utility-first, Responsive"
    },
    {
      name: "Material-UI",
      icon: <CodeIcon sx={{ fontSize: 48 }} />,
      color: "#007FFF",
      bgColor: alpha("#007FFF", 0.1),
      level: 92,
      description: "Theming, Customization"
    }
  ];

  const scrollLeft = () => {
    if (scrollContainerRef.current) {
      const scrollAmount = isMobile ? 250 : 300;
      scrollContainerRef.current.scrollBy({ left: -scrollAmount, behavior: 'smooth' });
    }
  };

  const scrollRight = () => {
    if (scrollContainerRef.current) {
      const scrollAmount = isMobile ? 250 : 300;
      scrollContainerRef.current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    }
  };

  const updateArrowVisibility = () => {
    if (scrollContainerRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = scrollContainerRef.current;
      setShowLeftArrow(scrollLeft > 0);
      setShowRightArrow(scrollLeft < scrollWidth - clientWidth - 10);
      setScrollPosition(scrollLeft);
    }
  };

  const checkSkillsInView = () => {
    if (!scrollContainerRef.current) return;

    const container = scrollContainerRef.current;
    const containerRect = container.getBoundingClientRect();
    const containerLeft = containerRect.left;
    const containerWidth = containerRect.width;
    
    const newActiveSkills = [];
    
    skillRefs.current.forEach((skillRef, index) => {
      if (skillRef) {
        const skillRect = skillRef.getBoundingClientRect();
        const skillCenter = skillRect.left + skillRect.width / 2;
        const distanceFromCenter = Math.abs(skillCenter - (containerLeft + containerWidth / 2));
        
        const visibilityRatio = Math.max(0, 1 - (distanceFromCenter / (containerWidth / 2)));
        
        if (visibilityRatio > 0.2) {
          newActiveSkills.push({
            index,
            visibility: visibilityRatio
          });
        }
      }
    });
    
    setActiveSkills(newActiveSkills);
  };

  useEffect(() => {
    const container = scrollContainerRef.current;
    if (container) {
      container.addEventListener('scroll', updateArrowVisibility);
      container.addEventListener('scroll', checkSkillsInView);
      updateArrowVisibility();
      checkSkillsInView();
      return () => {
        container.removeEventListener('scroll', updateArrowVisibility);
        container.removeEventListener('scroll', checkSkillsInView);
      };
    }
  }, []);

  const getSkillVisibility = (index) => {
    const activeSkill = activeSkills.find(skill => skill.index === index);
    return activeSkill ? activeSkill.visibility : 0;
  };

  return (
    <Box
      id="skills"
      sx={{
        py: { xs: 4, sm: 6, md: 10 },
        px: { xs: 1, sm: 2, md: 0 },
        position: "relative",
        overflow: "hidden",
        maxWidth: 1300,
        mx: 'auto',
        marginTop: { xs: -6, md: -10 },
      }}
    >
      <Container maxWidth="lg">
        {/* Header */}
        <Box sx={{ textAlign: "center", mb: { xs: 4, sm: 5, md: 8 }, px: { xs: 1, sm: 0 } }}>
          <Typography
            variant="h3"
            sx={{
              mb: { xs: 2, sm: 3, md: 6 },
              textAlign: "center",
              background: "linear-gradient(90deg, #b319d2ff, #ddd3dfff, #f38021ff)",
              backgroundSize: "200% auto",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
              fontSize: { xs: "1.5rem", sm: "2rem", md: "3rem" },
              animation: "shine 3s ease-in-out infinite",
              "@keyframes shine": {
                "0%, 100%": { backgroundPosition: "0% center" },
                "50%": { backgroundPosition: "100% center" },
              },
              fontWeight: { xs: 600, md: 700 },
              px: { xs: 1, sm: 0 }
            }}
          >
            Technical Skills
          </Typography>
        </Box>

        {/* Horizontal Scroll Container with Arrows */}
        <Box sx={{ position: 'relative', mb: 3 }}>
          {/* Left Arrow - Now visible on all screens */}
          {showLeftArrow && (
            <IconButton
              onClick={scrollLeft}
              sx={{
                position: 'absolute',
                left: { xs: -8, sm: -12, md: -30 },
                top: '50%',
                transform: 'translateY(-50%)',
                zIndex: 10,
                background: alpha(theme.palette.primary.main, 0.9),
                color: 'white',
                boxShadow: theme.shadows[2],
                '&:hover': {
                  background: theme.palette.primary.main,
                },
                display: 'flex', // Always show on all screens
                width: { xs: 32, sm: 40, md: 48 },
                height: { xs: 32, sm: 40, md: 48 },
              }}
            >
              <ChevronLeftIcon sx={{ fontSize: { xs: 20, sm: 24, md: 30 } }} />
            </IconButton>
          )}

          {/* Skills Horizontal Scroll */}
          <Box
            ref={scrollContainerRef}
            sx={{
              display: 'flex',
              gap: { xs: 2, sm: 3 },
              overflowX: 'auto',
              scrollbarWidth: 'none',
              '&::-webkit-scrollbar': {
                display: 'none'
              },
              pb: 2,
              px: { xs: 2, sm: 1 },
              scrollBehavior: 'smooth',
              mx: { xs: 1, sm: 0 },
            }}
          >
            {skills.map((skill, index) => {
              const visibility = getSkillVisibility(index);
              const scale = isMobile ? 0.9 + (visibility * 0.1) : 0.9 + (visibility * 0.2);
              const opacity = 0.6 + (visibility * 0.4);

              return (
                <Card
                  key={skill.name}
                  ref={el => skillRefs.current[index] = el}
                  sx={{
                    minWidth: { xs: 220, sm: 250, md: 280 },
                    maxWidth: { xs: 220, sm: 250, md: 280 },
                    height: { xs: 280, sm: 300, md: 320 },
                    borderRadius: { xs: 2, sm: 3 },
                    background: theme.palette.background.paper,
                    position: 'relative',
                    overflow: 'hidden',
                    transition: 'all 0.5s cubic-bezier(0.4, 0, 0.2, 1)',
                    transform: `scale(${scale})`,
                    opacity: opacity,
                    boxShadow: `0 8px 20px ${alpha(skill.color, visibility * 0.3)}`,
                    '&:hover': {
                      transform: `scale(${Math.min(scale + 0.05, isMobile ? 1.05 : 1.15)})`,
                      boxShadow: `0 15px 30px ${alpha(skill.color, 0.4)}`,
                      '& .skill-icon': {
                        transform: isMobile ? 'scale(1.05)' : 'scale(1.1) rotate(5deg)',
                      }
                    },
                    animation: 'slideIn 0.5s ease-out',
                    animationDelay: `${index * 0.1}s`,
                    animationFillMode: 'both',
                    '@keyframes slideIn': {
                      '0%': {
                        opacity: 0,
                        transform: 'translateX(30px)'
                      },
                      '100%': {
                        opacity: 1,
                        transform: 'translateX(0)'
                      }
                    }
                  }}
                >
                  {/* Background Gradient */}
                  <Box
                    sx={{
                      position: 'absolute',
                      top: 0,
                      left: 0,
                      right: 0,
                      height: { xs: 100, md: 120 },
                      background: `linear-gradient(135deg, ${alpha(skill.color, visibility * 0.2)} 0%, transparent 100%)`,
                      transition: 'all 0.5s ease',
                    }}
                  />

                  {/* Active indicator dot */}
                  {visibility > 0.8 && !isMobile && (
                    <Box
                      sx={{
                        position: 'absolute',
                        top: { xs: 12, md: 16 },
                        right: { xs: 12, md: 16 },
                        width: { xs: 8, md: 12 },
                        height: { xs: 8, md: 12 },
                        borderRadius: '50%',
                        background: skill.color,
                        animation: 'pulse 2s infinite',
                        '@keyframes pulse': {
                          '0%': { boxShadow: `0 0 0 0 ${alpha(skill.color, 0.7)}` },
                          '70%': { boxShadow: `0 0 0 8px ${alpha(skill.color, 0)}` },
                          '100%': { boxShadow: `0 0 0 0 ${alpha(skill.color, 0)}` },
                        }
                      }}
                    />
                  )}

                  <CardContent sx={{ 
                    p: { xs: 2, sm: 3 }, 
                    height: '100%', 
                    display: 'flex', 
                    flexDirection: 'column',
                    '&:last-child': { pb: { xs: 2, sm: 3 } }
                  }}>
                    {/* Skill Icon */}
                    <Box
                      sx={{
                        display: 'flex',
                        justifyContent: 'center',
                        mb: { xs: 2, sm: 3 },
                        position: 'relative',
                        zIndex: 1,
                      }}
                    >
                      <Box
                        className="skill-icon"
                        sx={{
                          width: { xs: 80, sm: 90, md: 100 },
                          height: { xs: 80, sm: 90, md: 100 },
                          borderRadius: '50%',
                          background: `linear-gradient(135deg, ${skill.color}, ${alpha(skill.color, 0.7)})`,
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          color: 'white',
                          transition: 'all 0.3s ease',
                          boxShadow: `0 6px 20px ${alpha(skill.color, visibility * 0.3)}`,
                          filter: `brightness(${0.9 + visibility * 0.2})`,
                        }}
                      >
                        {React.cloneElement(skill.icon, { 
                          sx: { fontSize: { xs: 36, sm: 42, md: 48 } } 
                        })}
                      </Box>
                    </Box>

                    {/* Skill Name */}
                    <Typography
                      variant={isMobile ? "h6" : "h5"}
                      fontWeight={isMobile ? 600 : 700}
                      textAlign="center"
                      sx={{
                        mb: 1,
                        transform: `translateY(${(1 - visibility) * 8}px)`,
                        transition: 'transform 0.5s ease',
                        fontSize: { xs: '1rem', sm: '1.1rem', md: '1.25rem' }
                      }}
                    >
                      {skill.name}
                    </Typography>

                    {/* Skill Description */}
                    <Typography
                      variant="body2"
                      color="text.secondary"
                      textAlign="center"
                      sx={{
                        mb: { xs: 2, sm: 3 },
                        flexGrow: 1,
                        fontSize: { xs: '0.8rem', sm: '0.85rem', md: '0.9rem' },
                        transform: `translateY(${(1 - visibility) * 5}px)`,
                        transition: 'transform 0.5s ease',
                        lineHeight: 1.4,
                      }}
                    >
                      {skill.description}
                    </Typography>

                    {/* Progress Bar */}
                    <Box sx={{ width: '100%' }}>
                      <Typography
                        variant="caption"
                        sx={{
                          display: 'block',
                          textAlign: 'right',
                          mb: 0.5,
                          color: skill.color,
                          fontWeight: 600,
                          opacity: visibility,
                          transition: 'opacity 0.5s ease',
                          fontSize: { xs: '0.7rem', sm: '0.75rem' }
                        }}
                      >
                        {/* {skill.level}% */}
                      </Typography>
                      <Box
                        sx={{
                          width: '100%',
                          height: { xs: 4, sm: 5, md: 6 },
                          borderRadius: { xs: 2, sm: 3 },
                          background: alpha(theme.palette.divider, 0.2),
                          overflow: 'hidden',
                        }}
                      >
                        <Box
                          sx={{
                            width: `${skill.level}%`,
                            height: '100%',
                            background: `linear-gradient(90deg, ${skill.color}, ${alpha(skill.color, 0.7)})`,
                            borderRadius: { xs: 2, sm: 3 },
                            transition: 'width 1.5s ease',
                            boxShadow: `0 0 8px ${alpha(skill.color, visibility * 0.2)}`,
                          }}
                        />
                      </Box>
                    </Box>
                  </CardContent>
                </Card>
              );
            })}
          </Box>

          {/* Right Arrow - Now visible on all screens */}
          {showRightArrow && (
            <IconButton
              onClick={scrollRight}
              sx={{
                position: 'absolute',
                right: { xs: -8, sm: -12, md: -50 },
                top: '50%',
                transform: 'translateY(-50%)',
                zIndex: 10,
                background: alpha(theme.palette.primary.main, 0.9),
                color: 'white',
                boxShadow: theme.shadows[2],
                '&:hover': {
                  background: theme.palette.primary.main,
                },
                display: 'flex', // Always show on all screens
                width: { xs: 32, sm: 40, md: 48 },
                height: { xs: 32, sm: 40, md: 48 },
              }}
            >
              <ChevronRightIcon sx={{ fontSize: { xs: 20, sm: 24, md: 30 } }} />
            </IconButton>
          )}
        </Box>

        {/* Scroll Progress Indicator */}
        <Box sx={{ mt: 3, mb: 2, px: { xs: 1, sm: 0 } }}>
          <Box
            sx={{
              width: '100%',
              height: { xs: 3, sm: 4 },
              borderRadius: 2,
              background: alpha(theme.palette.divider, 0.2),
              position: 'relative',
              overflow: 'hidden',
            }}
          >
            <Box
              sx={{
                position: 'absolute',
                left: 0,
                top: 0,
                height: '100%',
                width: scrollContainerRef.current 
                  ? `${(scrollPosition / (scrollContainerRef.current.scrollWidth - scrollContainerRef.current.clientWidth)) * 100}%`
                  : '0%',
                background: `linear-gradient(90deg, ${theme.palette.primary.main}, ${theme.palette.secondary.main})`,
                borderRadius: 2,
                transition: 'width 0.3s ease',
              }}
            />
          </Box>
          <Typography
            variant="caption"
            color="white"
            sx={{
              display: 'flex',
              justifyContent: 'space-between',
              mt: 1,
              fontSize: { xs: '0.7rem', sm: '0.75rem' },
              flexDirection: { xs: 'column', sm: 'row' },
              gap: { xs: 0.5, sm: 0 },
            }}
          >
            <span>Scroll to explore skills</span>
            <span>{activeSkills.length > 0 ? `${activeSkills.length} skills in view` : 'Scroll to view skills'}</span>
          </Typography>
        </Box>

        {/* Navigation Dots - More prominent on mobile */}
        <Box sx={{ 
          display: 'flex', 
          justifyContent: 'center', 
          gap: 1, 
          mt: 3,
          flexWrap: 'wrap',
          px: { xs: 1, sm: 0 }
        }}>
          {skills.map((skill, index) => {
            const isActive = getSkillVisibility(index) > 0.5;
            return (
              <Box
                key={index}
                onClick={() => {
                  if (scrollContainerRef.current && skillRefs.current[index]) {
                    skillRefs.current[index].scrollIntoView({
                      behavior: 'smooth',
                      block: 'nearest',
                      inline: 'center'
                    });
                  }
                }}
                sx={{
                  width: isActive ? { xs: 20, sm: 24 } : { xs: 6, sm: 8 },
                  height: { xs: 6, sm: 8 },
                  borderRadius: '4px',
                  background: isActive ? skill.color : alpha(theme.palette.primary.main, 0.3),
                  cursor: 'pointer',
                  transition: 'all 0.3s ease',
                  '&:hover': {
                    background: skill.color,
                    width: { xs: 20, sm: 24 },
                  },
                  flexShrink: 0,
                }}
              />
            );
          })}
        </Box>
      </Container>
      
      {/* Technical Image - Adjusted for mobile */}
      <Box
        sx={{
          display: 'flex',
          justifyContent: 'center',
          mt: { xs: 3, sm: 4 },
          mb: { xs: 3, sm: 4 },
          overflow: 'hidden',
          px: { xs: 2, sm: 0 },
        }}
      >
        <Box
          component="img"
          src={Technical}
          alt="Technical"
          sx={{
            width: { xs: 250, sm: 350, md: 340 },
            maxWidth: "90%",
            objectFit: "contain",
            borderRadius: { xs: 2, sm: 3 },
            // Reduced animation on mobile
            animation: isMobile ? 'slideLeftRight 12s ease-in-out infinite' : 'slideLeftRight 8s ease-in-out infinite',
            '@keyframes slideLeftRight': {
              '0%': {
                transform: isMobile ? 'translateX(-30px)' : 'translateX(-50px)',
              },
              '50%': {
                transform: isMobile ? 'translateX(30px)' : 'translateX(50px)',
              },
              '100%': {
                transform: isMobile ? 'translateX(-30px)' : 'translateX(-50px)',
              },
            },
            boxShadow: `
              0 0 15px ${alpha(theme.palette.primary.main, 0.2)},
              0 0 30px ${alpha(theme.palette.secondary.main, 0.15)}
            `,
            border: `2px solid transparent`,
            background: `linear-gradient(${theme.palette.background.paper}, ${theme.palette.background.paper}) padding-box,
                        linear-gradient(45deg, ${theme.palette.primary.main}, ${theme.palette.secondary.main}) border-box`,
            transition: 'all 0.5s ease',
            '&:hover': {
              animation: 'none',
              transform: isMobile ? 'scale(1.02)' : 'scale(1.05)',
              boxShadow: `
                0 0 20px ${alpha(theme.palette.primary.main, 0.4)},
                0 0 40px ${alpha(theme.palette.secondary.main, 0.25)},
                0 0 60px ${alpha('#9c27b0', 0.15)}
              `,
            },
          }}
        />
      </Box>
    </Box>
  );
};

export default Skills;