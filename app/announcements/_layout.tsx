import { Stack } from "expo-router";
import { DETAIL_STACK_OPTIONS } from "@/components/header-controls";
import {
	ROOT_BACK_OPTIONS,
	useStackScreenOptions,
} from "@/lib/navigation/stack-options";

export default function AnnouncementsLayout() {
	const screenOptions = useStackScreenOptions(DETAIL_STACK_OPTIONS);
	return (
		<Stack screenOptions={screenOptions}>
			<Stack.Screen
				name="index"
				options={{
					title: "",
					...ROOT_BACK_OPTIONS,
				}}
			/>
			<Stack.Screen
				name="[announcementId]"
				options={{ title: "", ...ROOT_BACK_OPTIONS }}
			/>
		</Stack>
	);
}
