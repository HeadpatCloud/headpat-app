import { Stack } from "expo-router";
import { DETAIL_STACK_OPTIONS } from "@/components/header-controls";
import { useI18n } from "@/lib/i18n/provider";
import {
	ROOT_BACK_OPTIONS,
	useStackScreenOptions,
} from "@/lib/navigation/stack-options";

export default function PostLayout() {
	const screenOptions = useStackScreenOptions(DETAIL_STACK_OPTIONS);
	const { t } = useI18n();
	return (
		<Stack screenOptions={screenOptions}>
			<Stack.Screen
				name="[galleryId]"
				options={{ title: "", ...ROOT_BACK_OPTIONS }}
			/>
			<Stack.Screen
				name="edit/[galleryId]"
				options={{ title: t("gallery.editPost") }}
			/>
		</Stack>
	);
}
