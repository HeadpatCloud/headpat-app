import { Stack } from "expo-router";
import { useI18n } from "@/lib/i18n/provider";
import {
	ROOT_BACK_OPTIONS,
	useStackScreenOptions,
} from "@/lib/navigation/stack-options";

// The map is opened from Home and More (it has no tab, like on the website), so
// its root screen needs its own back button.
export default function LocationsLayout() {
	const screenOptions = useStackScreenOptions();
	const { t } = useI18n();
	return (
		<Stack screenOptions={screenOptions}>
			<Stack.Screen
				name="index"
				options={{ title: t("titles.map"), ...ROOT_BACK_OPTIONS }}
			/>
			<Stack.Screen name="nearby" options={{ title: t("titles.nearby") }} />
			<Stack.Screen
				name="share"
				options={{ title: t("locations.manageTitle") }}
			/>
		</Stack>
	);
}
