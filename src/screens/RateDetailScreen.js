import { useEffect, useState } from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { getFlagEmoji, formatAmount } from '../utils/currency';
import { formatDate } from '../utils/date';
import { isRateSaved, addSavedRate, removeSavedRate } from '../storage/savedRatesStorage';

const SAMPLE_AMOUNTS = [1, 10, 100, 1000];

export default function RateDetailScreen({ route }) {
  const { code, rate, date } = route.params;
  const [isSaved, setIsSaved] = useState(false);

  useEffect(() => {
    isRateSaved(code).then(setIsSaved);
  }, [code]);

  async function toggleSaved() {
    if (isSaved) {
      await removeSavedRate(code);
      setIsSaved(false);
    } else {
      await addSavedRate({ code, rate, date });
      setIsSaved(true);
    }
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.flag}>{getFlagEmoji(code)}</Text>
        <Text style={styles.title}>{code}</Text>
        <Text style={styles.subtitle}>1 EUR = {rate} {code}</Text>
        <Text style={styles.subtitle}>Kur tarihi: {formatDate(date)}</Text>
      </View>

      <Text style={styles.sectionTitle}>Karşılıklar</Text>

      <View style={styles.card}>
        {SAMPLE_AMOUNTS.map((amount, index) => (
          <View
            key={amount}
            style={[
              styles.row,
              index < SAMPLE_AMOUNTS.length - 1 && styles.rowDivider,
            ]}
          >
            <Text style={styles.fromText}>{amount} EUR</Text>
            <Text style={styles.toText}>
              {formatAmount(amount * rate)} {code}
            </Text>
          </View>
        ))}
      </View>

      <Pressable
        style={({ pressed }) => [
          styles.saveButton,
          isSaved && styles.removeButton,
          pressed && styles.buttonPressed,
        ]}
        onPress={toggleSaved}
      >
        <Text style={[styles.saveButtonText, isSaved && styles.removeButtonText]}>
          {isSaved ? 'Kaydedilenlerden çıkar' : 'Kaydet'}
        </Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  header: { alignItems: 'center', marginTop: 16, marginBottom: 24, gap: 4 },
  flag: { fontSize: 56 },
  title: { fontSize: 28, fontWeight: '700' },
  subtitle: { fontSize: 15, color: '#666' },
  sectionTitle: {
    fontSize: 13,
    fontWeight: '600',
    color: '#888',
    marginBottom: 8,
    marginLeft: 4,
  },
  card: { backgroundColor: '#fff', borderRadius: 12, overflow: 'hidden' },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 14,
    paddingHorizontal: 16,
  },
  rowDivider: {
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: '#ddd',
  },
  fromText: { fontSize: 16, color: '#444' },
  toText: { fontSize: 16, fontWeight: '600', fontVariant: ['tabular-nums'] },
  saveButton: {
    marginTop: 24,
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: 'center',
    backgroundColor: '#2f5bea',
  },
  removeButton: {
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#e5484d',
  },
  buttonPressed: { opacity: 0.7 },
  saveButtonText: { fontSize: 16, fontWeight: '600', color: '#fff' },
  removeButtonText: { color: '#e5484d' },
});