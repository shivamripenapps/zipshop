// import DocumentPicker from 'react-native-document-picker';
import React from 'react';
import { View, Button, StyleSheet } from 'react-native';
// import { useState } from 'react';
import { pick } from '@react-native-documents/picker';

const Uploadfile = () => {
  //   const [fileName, setFileName] = useState<string | null>(null);

  const pickFile = async () => {
    try {
      const [file] = await pick(); // returns an array

      if (file) {
        console.log('Picked file: ', file);
      }
    } catch (err: any) {
      if (err.name === 'AbortError') {
        console.log('User cancelled the picker');
      } else {
        console.log('Unexpected error:', err);
      }
    }
  };
  //     try {
  //       const res = await DocumentPicker.pick();

  //       console.log('Picked file: ', res);

  //     } catch (err) {
  //       if (DocumentPicker.isCancel(err)) {
  //         console.log('User cancelled the picker');
  //       } else {
  //         // console.error(err);
  //         console.log('====================================');
  //         console.log(err);
  //         console.log('====================================');
  //       }
  //     }
  //   };
  return (
    <View style={styles.container}>
      <Button
        title="Upload File"
        onPress={() => {
          console.log('pickFile');
          pickFile();
        }}
      />
      {/* {fileName && (
        <Text style={styles.fileName}>Selected file: {fileName}</Text>
      )} */}
    </View>
  );
};
const styles = StyleSheet.create({
  container: { padding: 20, },
  fileName: { fontSize: 16 },
});

export default Uploadfile;
