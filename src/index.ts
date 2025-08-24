import { getStyle } from "./styles";

const theme = {
  $schema: "https://zed.dev/schema/themes/v0.2.0.json",
  name: "Pastel",
  author: "Smit Barmase <heysmitbarmase@gmail.com>",
  themes: [
    {
      name: "Pastel Dark",
      appearance: "dark",
      style: getStyle(),
    },
  ],
};

await Bun.write("./themes/pastel-theme.json", JSON.stringify(theme, null, 2));
console.log("pastel theme generated");
