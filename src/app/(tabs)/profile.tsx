import { useUser } from "@clerk/expo";
import { Ionicons } from "@expo/vector-icons";
import { Href, Link, router } from "expo-router";
import { Image, Pressable, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { toast } from "sonner-native";

interface ProfileMenuItem {
  title: string;
  icon: React.ComponentProps<typeof Ionicons>["name"];
  href?: Href;
}

const profileMenu: ProfileMenuItem[] = [
  {
    title: "My Account",
    icon: "person",
    href: "/(profile)/my-account",
  },
  {
    title: "Settings",
    icon: "settings",
    href: "/(profile)/settings",
  },
  {
    title: "Help Center",
    icon: "help-circle",
  },
  {
    title: "Contact",
    icon: "call",
  },
];

const Profile = () => {
  const { user } = useUser();
  const name = user?.fullName ?? "User";
  const email = user?.primaryEmailAddress?.emailAddress ?? "";
  const imageUrl = user?.imageUrl;

  const joinedDate = user?.createdAt
    ? user.createdAt.toLocaleDateString("en-NG", {
        day: "numeric",
        month: "long",
        year: "numeric",
      })
    : "N/A";

  return (
    <SafeAreaView className="flex-1 bg-[#2C14DD]" edges={["top"]}>
      {/* Header */}
      <View className="flex-row mt-5 justify-between px-7">
        <Text className="text-white text-xl font-semibold">Profile</Text>

        <Link href="/(profile)/my-account">
          <Text className="text-gray-400 font-semibold text-base">
            Edit Profile
          </Text>
        </Link>
      </View>

      {/* User information */}
      <View className="flex-row items-center px-7 mt-8 mb-5">
        {imageUrl ? (
          <Image
            source={{ uri: user.imageUrl }}
            resizeMode="cover"
            className="w-20 h-20 rounded-full"
          />
        ) : (
          <View className="w-16 h-16 rounded-full bg-white items-center justify-center">
            <Text className="text-[#3215E8] text-xl font-bold">
              {name?.charAt(0) ?? "U"}
            </Text>
          </View>
        )}

        <View className="ml-4">
          <Text className="text-white font-semibold text-xl">
            {name ?? "User"}
          </Text>

          <Text className="text-white/70 text-sm mt-1 font-semibold">
            {email ?? ""}
          </Text>
        </View>
      </View>

      {/* Profile menu */}
      <View className="flex-1 bg-[#F4F6FF] rounded-t-[30px] mt-8 px-5 pt-5">
        {profileMenu.map((item) => (
          <Pressable
            key={item.title}
            onPress={() => {
              if (item.href) {
                router.push(item.href);
              } else {
                toast.info("Coming soon!", {
                  description: `${item.title} will be available soon.`,
                });
              }
            }}
            className="flex-row items-center py-3 mb-2"
          >
            {/* Icon */}
            <View className="w-12 h-12 rounded-xl bg-[#E9E8FF] items-center justify-center">
              <Ionicons name={item.icon} size={21} color="#776BFF" />
            </View>

            {/* Title */}
            <Text className="flex-1 ml-4 text-sm font-medium text-[#252525]">
              {item.title}
            </Text>

            {/* Chevron */}
            <Ionicons name="chevron-forward" size={18} color="#C5C5D0" />
          </Pressable>
        ))}
      </View>

      {/* Profile footer */}
      <View className="mt-auto pb-10 px-8 bg-['#F4F6FF']">
        <Text className="text-[#77778A] text-xs text-center leading-5">
          You joined Brees on {joinedDate}. We're glad to have you with us as we
          help you better manage your finances.
        </Text>
      </View>
    </SafeAreaView>
  );
};

export default Profile;
