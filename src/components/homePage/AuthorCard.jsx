import Card from "@mui/material/Card";
import CardActionArea from "@mui/material/CardActionArea";

import profile from "../../assets/images/profile.svg";

const AuthorCard = () => {
  return (
    <Card className="text-center text-white bg-zinc-900/50! backdrop-blur-xl! border! border-white/10! rounded-2xl! shadow-xl! shadow-black/20! transition-all! duration-300 hover:-translate-y-2 hover:border-pink-600!">
      <CardActionArea
        className="text-center space-y-1.5 py-5!"
        sx={{
          "& .MuiTouchRipple-child": {
            backgroundColor: "#ec4899",
          },
        }}
      >
        <img
          src={profile}
          alt="Profile"
          className="w-20 h-20 text-center mx-auto"
        />
        <h4 className="text-md text-white font-semibold">محمد نادری</h4>
        <span className="text-gray-300 text-sm font-light">توسعه‌دهنده فرانت‌اند</span>
      </CardActionArea>
    </Card>
  );
};

export default AuthorCard;
