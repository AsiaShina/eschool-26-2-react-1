function Greeting({ name, nameChanged }) {
  if (nameChanged) {
    return <p>Привет, у тебя поменялось имя, теперь ты <strong>{name}</strong>!</p>
  }
  return <p>Привет, <strong>{name}</strong>!</p>
}

export default Greeting