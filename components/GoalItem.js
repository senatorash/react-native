import { StyleSheet, View, Text, Pressable } from "react-native";

const GoalItem = ({ item, onDeleteGoal }) => {
  return (
    <Pressable
      android_ripple={{ color: "#ffff" }}
      onPress={onDeleteGoal.bind(this, item.id)}
      style={({ pressed }) => pressed && styles.pressed}
    >
      <View style={styles.goalItem}>
        <Text style={styles.goalText}>{item.text}</Text>
      </View>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  goalItem: {
    margin: 8,

    borderRadius: 6,
    backgroundColor: "#5e0acc",
    color: "white",
  },
  pressed: {
    opacity: 0.5,
  },

  goalText: {
    padding: 8,
    color: "white",
  },
});

export default GoalItem;
