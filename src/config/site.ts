import { wedding } from "@/content/wedding";

const { groom, bride } = wedding.couple;

export const site = {
  name: `${groom.name.en} and ${bride.name.en}`,
  title: `${groom.name.en} weds ${bride.name.en} | Shubh Vivah`,
  description: `You are warmly invited to the wedding of ${groom.name.en} and ${bride.name.en} in ${wedding.muhurat.city.en}. See the programme, timings and venue directions in English or Hindi.`,
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.example.com",
  /** Private family page: keep out of search engines. Set to true to allow indexing. */
  indexable: false,
};
