import { Box, Typography } from "@mui/material";
import merncomputer from "../IMG/computer1.jpg";

export default function About() {
  return (
    <Box
      id="about"
      sx={{
        minHeight: { xs: "auto", md: "100vh" },
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        mt: { xs: -10, md: -20 },
        px: { xs: 1.4, sm: 3, md: 2 },
        mb: { xs: 8, md: -8 },
        py: { xs: 3, md: 0 },
        overflow: "hidden",
      }}
    >
      {/* CARD - Simple shadow bloom on hover */}
      <Box
        sx={{
          maxWidth: { xs: "100%", sm: 800, md: 1150 },
          width: { xs: "100%", md: "70%" },
          p: { xs: 3, sm: 4, md: 6 },
          borderRadius: { xs: 3, md: 4 },
          background: "#fff",
          display: "flex",
          flexDirection: { xs: "column", md: "row" },
          alignItems: "center",
          justifyContent: "center",
          gap: { xs: 4, sm: 5, md: 6 },
          boxShadow: { 
            xs: "0 10px 30px rgba(0,0,0,0.1)", 
            md: "0 20px 50px rgba(0,0,0,0.12)" 
          },
          mx: "auto",
          overflow: "hidden",
          transition: "box-shadow 0.4s ease",
          
          // SIMPLE BLOOM - Just enhanced shadow on hover
          '&:hover': {
            boxShadow: { 
              xs: "0 20px 60px rgba(25, 118, 210, 0.25), 0 0 40px rgba(156, 39, 176, 0.15)", 
              md: "0 30px 90px rgba(25, 118, 210, 0.3), 0 0 60px rgba(156, 39, 176, 0.2)" 
            },
          },
        }}
      >
        {/* LEFT CONTENT - NO CHANGES */}
        <Box
          sx={{
            flex: 1,
            width: "100%",
            textAlign: { xs: "center", md: "left" },
            order: { xs: 1, md: 1 },
          }}
        >
          <Typography
            sx={{
              fontWeight: 800,
              fontSize: { xs: "1.5rem", sm: "2rem", md: "2.2rem" },
              mb: 1.5,
              background: "linear-gradient(90deg, #1976d2, #9c27b0)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              lineHeight: 1.2,
            }}
          >
            About Me
          </Typography>

          <Box
            sx={{
              width: { xs: 80, md: 70 },
              height: 4,
              background: "linear-gradient(90deg, #1976d2, #9c27b0)",
              mx: { xs: "auto", md: 0 },
              borderRadius: 2,
              mb: { xs: 3, md: 2.5 },
            }}
          />

          <Typography
            sx={{
              maxWidth: { xs: "100%", sm: 600, md: 680 },
              mx: { xs: "auto", md: 0 },
              fontSize: { xs: "0.9rem", sm: "1.05rem", md: "1.05rem" },
              lineHeight: { xs: 1.7, md: 1.8 },
              color: "text.secondary",
              px: { xs: 0.5, md: 0 },
            }}
          >
            I am a passionate Frontend Developer specializing in modern web technologies with expertise
             in React, JavaScript, HTML, CSS, and Material-UI. I focus on creating responsive,
              intuitive, and high-performance user interfaces with clean code and seamless user 
              experiences. My approach combines technical precision with user-centered design
               to build scalable applications that engage users and drive results.
          </Typography>
        </Box>

        {/* RIGHT IMAGE - NO CHANGES */}
        <Box
          sx={{
            flex: 1,
            width: "100%",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            order: { xs: 2, md: 2 },
          }}
        >
          <Box
            component="img"
            src={merncomputer}
            alt="MERN Stack"
            sx={{
              width: "100%",
              maxWidth: { xs: 320, sm: 350, md: 420 },
              height: "auto",
              borderRadius: { xs: 2.5, md: 3 },
              objectFit: "contain",
              filter: "drop-shadow(0 15px 25px rgba(0,0,0,0.2))",
              border: "1px solid rgba(0,0,0,0.05)",
            }}
          />
        </Box>
      </Box>
    </Box>
  );
}