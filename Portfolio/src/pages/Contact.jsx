import {
  Box,
  Container,
  Grid,
  TextField,
  Button,
  Typography,
  Card,
  CardContent,
  IconButton,
  Stack,
  alpha,
  useTheme,
  Chip,
  MenuItem
} from "@mui/material";
import SendIcon from "@mui/icons-material/Send";
import LinkedInIcon from "@mui/icons-material/LinkedIn";
import GitHubIcon from "@mui/icons-material/GitHub";
import EmailIcon from "@mui/icons-material/Email";
import PhoneIcon from "@mui/icons-material/Phone";
import PersonIcon from "@mui/icons-material/Person";
import ChatBubbleIcon from "@mui/icons-material/ChatBubble";
import WhatsAppIcon from "@mui/icons-material/WhatsApp";
import { useState } from "react";
import email from "../IMG/email.png";
export default function Contact() {
  const theme = useTheme();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Form submitted:", formData);
  };

  
const emailOptions = [
  "jayasuryavallimurugesan@gmail.com",
];

  return (
    <Box
      id="contact"
      sx={{
        py: { xs: 8, md: 12 },
        px: { xs: 2, sm: 3, md: 4 },
        maxWidth: 1300,
        mx: "auto",
        marginTop: -17,
      }}
    >

         <Box sx={{ position: "relative", zIndex: 1, mb: { xs: 6, md: 8 }, textAlign: "center" }}>
              <Typography
                variant="h2"
                fontWeight={900}
                sx={{
                  mb: 2,
                  fontSize: { xs: "2rem", sm: "2.5rem", md: "3rem", lg: "3.5rem" },
                  mt : { xs: 5, md: 0 },
            background: "linear-gradient(90deg, #b319d2ff, #ddd3dfff, #f38021ff)",
                  backgroundSize: "200% auto",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                  animation: "shine 3s ease-in-out infinite",
                  "@keyframes shine": {
                    "0%, 100%": { backgroundPosition: "0% center" },
                    "50%": { backgroundPosition: "100% center" },
                  },
                }}
              >
              
          Contact Me
              </Typography>
            </Box>

      {/* Contact Cards Grid - Now 3 in a row on desktop, 2 on tablet, 1 on mobile */}
      <Grid 
        container 
        spacing={3} 
        sx={{ 
          mb: { xs: 6, md: 8 },
          justifyContent: "center"
        }}
      >
        {/* Email Card */}
        <Grid item xs={12} sm={6} md={4}>
          <Card
            sx={{
              height: "100%",
              borderRadius: 3,
              width:220,
              background: theme.palette.background.paper,
              border: `1px solid ${alpha(theme.palette.divider, 0.1)}`,
              boxShadow: `0 4px 12px ${alpha(theme.palette.primary.main, 0.08)}`,
            }}
          >
            <CardContent sx={{ p: 3, textAlign: "center", height: "100%" }}>
              <Box
                sx={{
                  width: 60,
                  height: 60,
                  borderRadius: "50%",
                  background: `linear-gradient(135deg, ${theme.palette.primary.main}, ${theme.palette.primary.light})`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  mx: "auto",
                  mb: 2,
                }}
              >
                <EmailIcon sx={{ color: "white", fontSize: 28 }} />
              </Box>
              <Typography variant="h6" fontWeight={700} sx={{ mb: 1, fontSize: "1.125rem" }}>
                Email
              </Typography>
              <Typography variant="body2" color="text.secondary" sx={{ mb: 2, fontSize: "0.875rem" }}>
                Preferred contact
              </Typography>
              <Typography
                variant="body1"
                sx={{
                  color: theme.palette.primary.main,
                  fontWeight: 600,
                  wordBreak: "break-word",
                  fontSize: "0.9rem",
                  lineHeight: 1.4,
                }}
              >
                jayasuryavallimurugesan@gmail.com
              </Typography>
            </CardContent>
          </Card>
        </Grid>

        {/* Phone Card */}
        <Grid item xs={12} sm={6} md={4}>
          <Card
            sx={{
              height: "100%",
              borderRadius: 3,
              background: theme.palette.background.paper,
              border: `1px solid ${alpha(theme.palette.divider, 0.1)}`,
              width:200,
              boxShadow: `0 4px 12px ${alpha("#00C853", 0.08)}`,
            }}
          >
            <CardContent sx={{ p: 3, textAlign: "center", height: "100%" }}>
              <Box
                sx={{
                  width: 60,
                  height: 60,
                  borderRadius: "50%",
                  background: "linear-gradient(135deg, #00C853, #64DD17)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  mx: "auto",
                  mb: 2,
                }}
              >
                <PhoneIcon sx={{ color: "white", fontSize: 28 }} />
              </Box>
              <Typography variant="h6" fontWeight={700} sx={{ mb: 1, fontSize: "1.125rem" }}>
                Phone
              </Typography>
              <Typography variant="body2" color="text.secondary" sx={{ mb: 2, fontSize: "0.875rem" }}>
                Call or WhatsApp
              </Typography>
              <Typography
                variant="body1"
                sx={{
                  color: "#00C853",
                  fontWeight: 600,
                  fontSize: "0.9rem",
                }}
              >
                +91 6369638840
              </Typography>
            </CardContent>
          </Card>
        </Grid>

        {/* Social Media Card */}
        <Grid item xs={12} sm={12} md={4}>
          <Card
            sx={{
              height: "100%",
              borderRadius: 3,
              background: theme.palette.background.paper,
              border: `1px solid ${alpha(theme.palette.divider, 0.1)}`,
              boxShadow: `0 4px 12px ${alpha("#2962FF", 0.08)}`,
            }}
          >
            <CardContent sx={{ p: 3, textAlign: "center", height: "100%", width: 220 }}>
              <Box
                sx={{
                  width: 60,
                  height: 60,
                  borderRadius: "50%",
                  background: "linear-gradient(135deg, #2962FF, #448AFF)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  mx: "auto",
                  mb: 2,
                }}
              >
                <ChatBubbleIcon sx={{ color: "white", fontSize: 28 }} />
              </Box>
              <Typography variant="h6" fontWeight={700} sx={{ mb: 2, fontSize: "1.125rem" }}>
                Social Links
              </Typography>
              <Stack 
                direction="row" 
                spacing={2} 
                justifyContent="center"
                sx={{ flexWrap: "wrap", gap: 1 }}
              >
                <IconButton
                  href="https://www.linkedin.com/in/jayasuriya-v-126882295/"
                  target="_blank"
                  sx={{
                    background: alpha("#0077B5", 0.1),
                    border: `1px solid ${alpha("#0077B5", 0.2)}`,
                    "&:hover": {
                      background: alpha("#0077B5", 0.2),
                    },
                  }}
                >
                  <LinkedInIcon sx={{ color: "#0077B5" }} />
                </IconButton>
                <IconButton
                  // href="https://github.com/"
                  target="_blank"
                  sx={{
                    background: alpha("#333", 0.1),
                    border: `1px solid ${alpha("#333", 0.2)}`,
                    "&:hover": {
                      background: alpha("#333", 0.2),
                    },
                  }}
                >
                  <GitHubIcon sx={{ color: "#333" }} />
                </IconButton>
                <IconButton
                  href="https://wa.me/916369638840"
                  target="_blank"
                  sx={{
                    background: alpha("#25D366", 0.1),
                    border: `1px solid ${alpha("#25D366", 0.2)}`,
                    "&:hover": {
                      background: alpha("#25D366", 0.2),
                    },
                  }}
                >
                  <WhatsAppIcon sx={{ color: "#25D366" }} />
                </IconButton>
              </Stack>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Contact Form Section */}
      <Box sx={{ mb: { xs: 6, md: 8 } }}>
        <Typography
          variant="h5"
          fontWeight={700}
          sx={{
            mb: 4,
            textAlign: "center",
            color:"white",
            fontSize: { xs: "1.5rem", md: "1.75rem" },
          }}
        >
          Send me a message
        </Typography>

        <Card
          sx={{
            borderRadius: 3,
            background: theme.palette.background.paper,
            boxShadow: `0 8px 32px ${alpha(theme.palette.primary.main, 0.08)}`,
            border: `1px solid ${alpha(theme.palette.divider, 0.1)}`,
            maxWidth: 800,
            // width: 700,
            width: { xs: "100%", md: 700 },
            mx: "auto",
          }}
        >
       <CardContent sx={{ p: { xs: 2, md: 4 } }}>
<Box
  component="form"
  action="https://formsubmit.co/jayasuryavallimurugesan@gmail.com"
  method="POST"
>

    <Grid container spacing={3}>
                <Grid item xs={12} sm={6}>
                  <TextField
                    fullWidth
                    name="name"
                    label="Full Name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    InputProps={{
                      startAdornment: <PersonIcon sx={{ mr: 1.5, color: theme.palette.primary.main }} />,
                    }}
                    sx={{
                      "& .MuiOutlinedInput-root": {
                        borderRadius: 2,
                         width: 250,
                      },
                    }}
                  />
                </Grid>
              <Grid item xs={12} sm={6}>
  <TextField
    select
    fullWidth
    name="email"
    label="Email Address"
    value={formData.email}
    onChange={handleChange}
    required
    InputProps={{
      startAdornment: (
        <EmailIcon sx={{ mr: 1.5, color: theme.palette.primary.main }} />
      ),
    }}
    sx={{
      "& .MuiOutlinedInput-root": {
        borderRadius: 2,
        width: 250,
      },
    }}
  >
    {emailOptions.map((email) => (
      <MenuItem key={email} value={email}>
        {email}
      </MenuItem>
    ))}
  </TextField>
</Grid>
                <Grid item xs={12}>
                  <TextField
                    fullWidth
                    name="phone"
                    label="Phone Number"
                    value={formData.phone}
                    onChange={handleChange}
                    InputProps={{
                      startAdornment: <PhoneIcon sx={{ mr: 1.5, color: theme.palette.primary.main }} />,
                    }}
                    sx={{
                      "& .MuiOutlinedInput-root": {
                        borderRadius: 2,
                         width: 250,
                      },
                    }}
                  />
                </Grid>
                <Grid item xs={12}>
                  <TextField
                    fullWidth
                    name="subject"
                    label="Subject"
                    value={formData.subject}
                    onChange={handleChange}
                    placeholder="What would you like to discuss?"
                    sx={{
                      "& .MuiOutlinedInput-root": {
                        borderRadius: 2,
                         width: 250,
                      },
                    }}
                  />
                </Grid>
                <Grid item xs={12}>
                  <TextField
                    fullWidth
                    name="message"
                    // multiline
                    // rows={4}
                    label="Your Message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    placeholder="Tell me about your project or inquiry..."
                    sx={{
                      "& .MuiOutlinedInput-root": {
                        borderRadius: 2,
                         width: 250,
                      },
                    }}
                  />
                </Grid>
                <input type="hidden" name="_captcha" value="false" />
<input type="hidden" name="_cc" value="another@email.com" /> 
<input type="hidden" name="_template" value="table"/>
<Grid item xs={12}>
                  <Button
                    fullWidth
                    variant="contained"
                    size="large"
                    type="submit"
                    endIcon={<SendIcon />}
                    sx={{
                      py: 1.5,
                      borderRadius: 2,
                      
                      background: `linear-gradient(90deg, ${theme.palette.primary.main}, ${theme.palette.secondary.main})`,
                      fontWeight: 700,
                      fontSize: "1rem",
                    }}
                  >
                    Send Message
                  </Button>
                </Grid>
                    {/* <Grid
      item
      xs={12}
      md={5}
      sx={{
        display: { xs: "none", md: "flex" }, // hide on mobile
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <Box
        component="img"
        src={email}
        alt="Email Illustration"
        sx={{
          width: "100%",
          maxWidth: 320,
          height: "auto",
        }}
      />
    </Grid> */}
              </Grid>
            </Box>
          </CardContent>
        </Card>
      </Box>

    
    </Box>
  );
}