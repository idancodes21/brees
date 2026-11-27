import { Href, Link } from "expo-router";
import { Text, TouchableOpacity } from "react-native";
import { colors } from "../../constants/theme";

type AuthFooterProps = {
  title: string;
  href: Href;
};

export default function AuthFooter({ title, href }: AuthFooterProps) {
  return (
    <Link href={href} asChild>
      <TouchableOpacity
        className="rounded-full px-5 py-3"
        style={{ backgroundColor: colors.pill }}
      >
        <Text
          className="text-xs font-medium"
          style={{ color: colors.background }}
        >
          {title}
        </Text>
      </TouchableOpacity>
    </Link>
  );
}
