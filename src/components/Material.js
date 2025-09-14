// Sidebar imports
import {
  UilEstate,
  UilClipboardAlt,
  UilUsersAlt,
  UilPackage,
  UilChart,
  UilSignOutAlt,
} from "@iconscout/react-unicons";

// Analytics Cards imports
import { UilUsdSquare, UilMoneyWithdrawal } from "@iconscout/react-unicons";
// import { keyboard } from "@testing-library/user-event/dist/keyboard";

// Recent Card Imports
import image1 from "../components/imgs/image1.jpg";
import image2 from "../components/imgs/image2.jpg";
import image3 from "../components/imgs/image3.jpg";
import { color } from "framer-motion";

// Sidebar Data
export const SidebarData = [
  {
    icon: UilEstate,
    heading: "Dashboard",
  },
  {
    icon: UilClipboardAlt,
    heading: "Orders",
  },
  {
    icon: UilUsersAlt,
    heading: "Customers",
  },
  {
    icon: UilPackage,
    heading: 'Products'
  },
  {
    icon: UilChart,
    heading: 'Analytics'
  },
];

// Analytics Cards Data
export const cardsData = [
  {
    title: "Sales",
    color: {
      backGround: "linear-gradient(180deg, #34729c 0%, #34729c 100%)",
      boxShadow:"0px 10px 15px 0px rgba(169, 222, 232, 0.84)",
    },
    barValue: 90,
    value: "15,970",
    png: UilUsdSquare,
    series: [
      {
        name: "Sales",
        data: [31, 40, 28, 51, 42, 109, 100],
      },
    ],
  },
  {
    title: "Revenue",
    color: {
      backGround: "linear-gradient(180deg, #6cb1da 0%, #6cb1da 100%)",
      boxShadow:"0px 10px 15px 0px rgba(169, 222, 232, 0.84)",
    

   
    },
    barValue: 30,
    value: "12,270",
    png: UilMoneyWithdrawal,
    series: [
      {
        name: "Revenue",
        data: [10, 100, 50, 70, 80, 30, 40],
      },
    ],
  },
  {
    title: "Expenses",
    color: {
      backGround:
        "linear-gradient(180deg, #6ec1d1 0%, #6ec1d1 100%)",
      boxShadow:"0px 10px 15px 0px rgba(169, 222, 232, 0.84)",
      

    
    },
    barValue: 50,
    value: "2,270",
    png: UilClipboardAlt,
    series: [
      {
        name: "Expenses",
        data: [10, 25, 15, 30, 12, 15, 20],
      },
    ],
  },
];

// Recent Update Card Data
export const UpdatesData = [
  {
    img: image1,
    name: "Taylor Elexandra",
    
    noti: "has ordered one i.pad.",
    time: "85 seconds ago",
  },
  {
    img: image2,
    name: "Braistow evin",
    noti: "has recieve the i phone 13.",
    time: "10 minutes ago",
  },
  {
    img: image3,
    name: "Roch garden",
    noti: "has ordered Apple smart watch, and one mobile cover.",
    time: "1 hours ago",
  },
];