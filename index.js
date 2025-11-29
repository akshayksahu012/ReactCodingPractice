const Button = props => {
  //  Write your code here.
  const {name, className} = props
  return <button className={`button ${className}`}>{name}</button>
}

const element = (
  //  Write your code here.
  <div className='bg-container'>
    <h1 className='heading'>Social Buttons</h1>
    <div className='buttons'>
      <Button name='Like' className='btn1' />
      <Button name='Comment' className='btn2' />
      <Button name='Share' className='btn3' />
    </div>
  </div>
)

ReactDOM.render(element, document.getElementById('root'))
