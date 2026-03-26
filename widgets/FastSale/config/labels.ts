import { Building2 } from "lucide-react";
import { CircleAlert } from "lucide-react";
import { Building } from "lucide-react";
import { Warehouse } from "lucide-react";
import { ShoppingCart } from "lucide-react";

export const labels = [
  {
    id: 1,
    icon: ShoppingCart,
    title: "Торговые помещения до 200 м²",
  },
  {
    id: 2,
    icon: Building2,
    title: "Офисы до 400 м²",
  },
  {
    id: 3,
    icon: Warehouse,
    title: "Склады до 1000 м²",
  },
  {
    id: 4,
    icon: Building,
    title: "Отдельно стоящие здания до 1000 м²",
  },
  {
    id: 5,
    icon: CircleAlert,
    title: "Объекты с проблемной историей",
  },
];
