import { Skeleton } from 'moti/skeleton';
import { MotiView } from 'moti';
import { View, StyleSheet, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const Spacer = ({ height = 8 }: { height?: number }) => (
    <View style={{ height }} />
);

function LogCardSkeleton() {
    return (
        <View style={styles.logCard}>
            <Skeleton colorMode="light" radius={10} height={36} width={36} />

            <View style={styles.logBody}>
                <View style={styles.logTop}>
                    <Skeleton colorMode="light" radius={6} height={14} width={120} />
                    <Skeleton colorMode="light" radius={6} height={11} width={70} />
                </View>

                <Spacer height={6} />
                <Skeleton colorMode="light" radius={6} height={13} width="90%" />

                <Spacer height={4} />
                <Skeleton colorMode="light" radius={6} height={11} width={150} />
            </View>
        </View>
    );
}

function FilterChipSkeleton({ width }: { width: number }) {
    return (
        <Skeleton colorMode="light" radius={20} height={36} width={width} />
    );
}

export default function AuditLogSkeleton() {
    return (
        <SafeAreaView style={styles.safeArea}>
            <ScrollView
                contentContainerStyle={styles.listContent}
                showsVerticalScrollIndicator={false}
                scrollEnabled={false}
            >
                <View style={styles.header}>
                    <View style={styles.titleRow}>
                        <Skeleton colorMode="light" radius={14} height={48} width={48} />

                        <View style={{ gap: 6 }}>
                            <Skeleton colorMode="light" radius={6} height={22} width={110} />
                            <Skeleton colorMode="light" radius={6} height={13} width={150} />
                        </View>
                    </View>

                    <View style={styles.filtersRow}>
                        {[60, 72, 48, 80, 60].map((w, i) => (
                            <FilterChipSkeleton key={i} width={w} />
                        ))}
                    </View>
                </View>

                {Array.from({ length: 6 }).map((_, i) => (
                    <MotiView
                        key={i}
                        from={{ opacity: 0, translateY: 6 }}
                        animate={{ opacity: 1, translateY: 0 }}
                        transition={{
                            type: 'timing',
                            duration: 300,
                            delay: i * 60,
                        }}
                    >
                        <LogCardSkeleton />
                    </MotiView>
                ))}
            </ScrollView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    safeArea: {
        flex: 1,
        backgroundColor: '#f5f6f8',
    },
    listContent: {
        paddingHorizontal: 20,
        paddingBottom: 40,
    },
    header: {
        paddingBottom: 16,
        gap: 16,
    },
    titleRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 14,
    },
    filtersRow: {
        flexDirection: 'row',
        gap: 8,
        paddingVertical: 4,
    },
    logCard: {
        flexDirection: 'row',
        alignItems: 'flex-start',
        gap: 14,
        backgroundColor: '#ffffff',
        borderRadius: 14,
        padding: 14,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.05,
        shadowRadius: 4,
        elevation: 2,
        marginBottom: 10,
    },
    logBody: {
        flex: 1,
        gap: 0,
    },
    logTop: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
});