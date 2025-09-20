import React, { useState } from 'react';
import { View, TextInput, Button, FlatList, Text, StyleSheet, KeyboardAvoidingView, Platform } from 'react-native';

export default function CommentApp() {
  const [comments, setComments] = useState([]);
  const [input, setInput] = useState('');

  const handleAddComment = () => {
    const trimmed = input.trim();
    if (!trimmed) return;
    setComments([...comments, trimmed]);
    setInput('');
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      keyboardVerticalOffset={70}
    >
      <Text style={styles.title}>Comment Section</Text>
      <TextInput
        style={styles.input}
        placeholder="Write a comment"
        value={input}
        onChangeText={setInput}
        multiline
        onSubmitEditing={() => {
          // onSubmitEditing fires on Enter but only if multiline={false}, so we handle add with button
        }}
        blurOnSubmit={false}
      />
      <Button title="Submit Comment" onPress={handleAddComment} disabled={input.trim() === ''} />

      <FlatList
        style={styles.list}
        data={comments}
        keyExtractor={(item, index) => index.toString()}
        ListEmptyComponent={<Text style={styles.noComments}>Comment First</Text>}
        renderItem={({ item }) => (
          <View style={styles.commentBox}>
            <Text style={styles.commentText}>{item}</Text>
          </View>
        )}
      />
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: 'gray',
  },
  title: {
    fontSize: 22,
    marginBottom: 15,
    fontWeight: 'bold',
  },
  input: {
    borderColor: '#ccc',
    borderWidth: 1,
    borderRadius: 6,
    padding: 10,
    fontSize: 16,
    minHeight: 40,
    marginBottom: 20,
    textAlignVertical: 'top', // for Android multiline to start at top-left
  },
  list: {
    marginTop: 50,
  },
  noComments: {
    color: 'Blue',
    fontStyle: 'italic',
  },
  commentBox: {
    backgroundColor: 'green',
    padding: 12,
    borderRadius: 6,
    marginBottom: 20,
  },
  commentText: {
    fontSize: 16,
  },
});