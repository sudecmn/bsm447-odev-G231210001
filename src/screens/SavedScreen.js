import { useCallback, useState } from 'react';
import { View, Text, FlatList, StyleSheet } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { getSavedRates } from '../storage/savedRatesStorage';
import { formatDate } from '../utils/date';
import RateRow from '../components/RateRow';

export default function SavedScreen({ navigation }) {
  const [savedRates, setSavedRates] = useState([]);

  useFocusEffect(
    useCallback(() => {
      getSavedRates().then(setSavedRates);
    }, [])
  );

  function openDetail(item) {
    navigation.navigate('RateDetail', {
      code: item.code,
      rate: item.rate,
      date: item.date,
    });
  }

  return (
    <FlatList
      data={savedRates}
      keyExtractor={(item) => item.code}
      renderItem={({ item }) => (
        <View>
          <RateRow
            code={item.code}
            rate={item.rate}
            convertedAmount={item.rate}
            onPress={() => openDetail(item)}
          />
          <Text style={styles.dateText}>{formatDate(item.date)} kuru</Text>
        </View>
      )}
      ListEmptyComponent={
        <View style={styles.emptyBox}>
          <Text style={styles.emptyText}>Kaydedilen kur yok</Text>
        </View>
      }
    />
  );
}

const styles = StyleSheet.create({
  dateText: {
    position: 'absolute',
    right: 16,
    bottom: 6,
    fontSize: 11,
    color: '#aaa',
  },
  emptyBox: { paddingVertical: 48, alignItems: 'center' },
  emptyText: { fontSize: 16, color: '#999' },
});