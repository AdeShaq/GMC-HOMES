import React from 'react'

const CustomButton = ({ bgColor = "blue", txtColor = "white" }) => {
    const styles = {
        button : {
            backgroundColor: bgColor,
            color: txtColor
        }
    }
  return (
  <button style={styles.button}>{children}</button>
  )
}

export default CustomButton
