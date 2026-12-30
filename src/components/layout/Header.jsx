import { useState } from "react";
import Container from "@mui/material/Container";
import Button from "@mui/material/Button";
import Drawer from "@mui/material/Drawer";
import List from "@mui/material/List";
import ListItemButton from "@mui/material/ListItemButton";
import MenuIcon from '@mui/icons-material/Menu';
import IconButton from "@mui/material/IconButton";

const Header = () => {
  const [open, setOpen] = useState(false);

  return (
    <header className="px-5 mt-10">
      <Container
        maxWidth="lg"
        className="bg-zinc-900/50 backdrop-blur-xl border border-white/10 rounded-3xl shadow-xl shadow-black/20 py-5 px-6 md:py-7 md:px-10 flex justify-between items-center"
      >
        <h1 className="text-white text-2xl md:text-3xl font-bold">لوگو</h1>
        <nav className="hidden md:flex items-center gap-x-1">
          <Button
            href="#text-buttons"
            className="text-white! text-md rounded-xl! py-2! px-4! hover:bg-white/10!"
          >
            خانه
          </Button>
          <Button
            href="#text-buttons"
            className="text-white! text-md rounded-xl! py-2! px-4! hover:bg-white/10!"
          >
            مقالات
          </Button>
          <Button
            href="#text-buttons"
            className="text-white! text-md rounded-xl! py-2! px-4! hover:bg-white/10!"
          >
            نویسندگان
          </Button>
          <Button
            href="#text-buttons"
            className="text-white! text-md rounded-xl! py-2! px-4! hover:bg-white/10!"
          >
            درباره ما
          </Button>
        </nav>

        <IconButton onClick={() => setOpen(true)} className="text-white! md:hidden!">
          <MenuIcon className="w-8! h-8!" />
        </IconButton>
        <Drawer
          slotProps={{
            paper: {
              sx: {
                width: 270,
              },
            },
          }}
          anchor="right"
          className="w-1/4!"
          open={open}
          onClose={() => setOpen(false)}
        >
          <div className="bg-zinc-900 h-full px-4 py-8">
            <h1 className="text-white text-center text-3xl font-bold pb-6 border-b border-gray-700">لوگو</h1>
            <List className="space-y-1.5! pt-6!">
              <ListItemButton className="text-white! text-sm rounded-xl! py-3! px-4! hover:bg-white/10!">خانه</ListItemButton>
              <ListItemButton className="text-white! text-sm rounded-xl! py-3! px-4! hover:bg-white/10!">مقالات</ListItemButton>
              <ListItemButton className="text-white! text-sm rounded-xl! py-3! px-4! hover:bg-white/10!">نویسندگان</ListItemButton>
              <ListItemButton className="text-white! text-sm rounded-xl! py-3! px-4! hover:bg-white/10!">درباره ما</ListItemButton>
            </List>
          </div>
        </Drawer>
      </Container>
    </header>
  );
};

export default Header;