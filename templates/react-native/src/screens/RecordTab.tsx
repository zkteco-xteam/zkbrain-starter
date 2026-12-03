import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, ScrollView, StyleSheet } from 'react-native';

interface Props {
  isLocalRec: boolean;
  isCloudRec: boolean;
  pendingCount: number;
  onToggleLocal: () => void;
  onToggleCloud: (userId: string) => void;
  onSyncPending: () => void;
}

export function RecordTab(p: Props) {
  const [userId, setUserId] = useState('rn_user_01');

  return (
    <ScrollView style={s.page}>
      <View style={s.card}>
        <Text style={s.title}>System A: RecordManager (Account + REST API)</Text>
        <Text style={s.sub}>Captures Baseline (&gt;=30s) + Task (&gt;=60s) &amp; produces signed 3-table ZIP.</Text>
        <TouchableOpacity style={[s.btn, p.isLocalRec && s.btnStop]} onPress={p.onToggleLocal}>
          <Text style={s.btnTxt}>{p.isLocalRec ? 'Finish Local Record' : 'Start Local Record'}</Text>
        </TouchableOpacity>
      </View>

      <View style={s.card}>
        <Text style={s.title}>System B: CloudRecordManager (S3 + Offline Queue)</Text>
        <TextInput style={s.input} value={userId} onChangeText={setUserId} placeholder="User ID" placeholderTextColor="#64748b" />
        <View style={s.row}>
          <TouchableOpacity style={[s.btn, p.isCloudRec && s.btnStop]} onPress={() => p.onToggleCloud(userId)}>
            <Text style={s.btnTxt}>{p.isCloudRec ? 'Finish & Upload' : 'Start Cloud Record'}</Text>
          </TouchableOpacity>
          <TouchableOpacity style={s.btnSec} onPress={p.onSyncPending}>
            <Text style={s.btnTxt}>Sync Pending ({p.pendingCount})</Text>
          </TouchableOpacity>
        </View>
      </View>
    </ScrollView>
  );
}

const s = StyleSheet.create({
  page: { flex: 1, padding: 12 },
  card: { backgroundColor: '#1e293b', borderRadius: 12, padding: 14, marginBottom: 12 },
  title: { color: '#f8fafc', fontSize: 15, fontWeight: '700', marginBottom: 4 },
  sub: { color: '#94a3b8', fontSize: 12, marginBottom: 10 },
  input: { backgroundColor: '#0f172a', color: '#e2e8f0', padding: 8, borderRadius: 8, marginVertical: 8 },
  row: { flexDirection: 'row', gap: 8, flexWrap: 'wrap' },
  btn: { backgroundColor: '#0284c7', paddingVertical: 10, paddingHorizontal: 14, borderRadius: 8 },
  btnSec: { backgroundColor: '#334155', paddingVertical: 10, paddingHorizontal: 14, borderRadius: 8 },
  btnStop: { backgroundColor: '#dc2626' },
  btnTxt: { color: '#fff', fontWeight: '600', fontSize: 12 },
});
