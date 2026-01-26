import { Box, useTheme, useMediaQuery } from "@mui/material";
import Navbar from "./components/Navbar.jsx";
import Home from "./pages/Home.jsx";
import About from "./pages/About.jsx";
import Projects from "./pages/Projects.jsx";
import Education from "./pages/Education.jsx";
import Contact from "./pages/Contact.jsx";
import mernimg from "./IMG/background tech.jpg";
import Card  from "./pages/Card.jsx";
function App() {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));

  return (
    <Box
      sx={{
        minHeight: "100vh",
        overflowX: "hidden",
        width: "100%",
          mx: "auto",
          marginLeft: "auto",
          marginRight: "auto",
          marginTop: { xs: -8,},
          pt: 2,
          paddingLeft: 0,
          paddingRight: 0,
           border: "4px solid #691262ff", // Change #1a237e to your desired color
    borderRadius: "8px", // Optional: add rounded corners
    
    
    backgroundColor:"#1a237e",
          // Desktop: Background image
          backgroundImage: `url(${mernimg})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
          backgroundAttachment: "fixed",
          "&::before": {
            content: '""',
            position: "absolute",
            inset: 0,
            // background: "rgba(0, 0, 0, 0.5)",
            zIndex: 0,
          },
      
        
        position: "relative",
        
        // Improve scrolling on mobile
        WebkitOverflowScrolling: "touch",
      }}
    >
      {/* CONTENT WRAPPER */}
      <Box 
        sx={{ 
          position: "relative", 
          zIndex: 1,
          width: "100%",
          minHeight: "100vh",
          display: "flex",
          flexDirection: "column",
        }}
      >
        <Navbar />
        
        {/* Dynamic spacer for navbar */}
        <Box 
          sx={{ 
            height: { 
              xs: 56, // Mobile
              sm: 64, // Tablet
              md: 64  // Desktop
            },
            flexShrink: 0,
          }} 
        />
        
        {/* Main content container */}
        <Box
          sx={{
            flex: 1,
            width: "100%",
            maxWidth: "100vw",
            overflowX: "hidden",
            px: { xs: 0.6, sm: 1, md: 0 }, // Minimal padding on mobile
          }}
        >
          <Home />
          <About />
          <Projects />
          <Education />
            <Card />
          <Contact />
        
        </Box>
      </Box>
    </Box>
  );
}

export default App;