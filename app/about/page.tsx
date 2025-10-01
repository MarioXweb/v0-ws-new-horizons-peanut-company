import AboutClientPage from "./AboutClientPage"

export const metadata = {
  title: "About Us - Premium Peanut Processing Since 2016",
  description:
    "Learn about WS New Horizons, South Africa's trusted peanut processing company. Founded in 2016 by Wayne Strydom and Sean Johnston, offering peanut butter production, blanching, and roasting services.",
  openGraph: {
    title: "About WS New Horizons - Premium Peanut Processing",
    description:
      "Discover the story behind WS New Horizons, a FSSC 22000 certified peanut processing facility in South Africa.",
    url: "https://wsnh.co.za/about",
  },
}

export default function AboutPage() {
  return <AboutClientPage />
}
