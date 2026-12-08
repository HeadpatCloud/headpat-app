import { Stack } from "expo-router";
import { DETAIL_STACK_OPTIONS } from "@/components/header-controls";
import { useI18n } from "@/lib/i18n/provider";
import {
	ROOT_BACK_OPTIONS,
	useStackScreenOptions,
} from "@/lib/navigation/stack-options";

export default function TicketsLayout() {
	const screenOptions = useStackScreenOptions(DETAIL_STACK_OPTIONS);
	const { t } = useI18n();
	return (
		<Stack screenOptions={screenOptions}>
			<Stack.Screen
				name="index"
				options={{
					title: "",
					// Root of this nested stack: the parent (root) header is hidden, so
					// add an explicit back affordance to return to the menu.
					...ROOT_BACK_OPTIONS,
				}}
			/>
			<Stack.Screen name="new" options={{ title: "" }} />
			<Stack.Screen name="[ticketId]" options={{ title: t("titles.ticket") }} />
		</Stack>
	);
}
