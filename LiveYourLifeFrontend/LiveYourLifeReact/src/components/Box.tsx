import '../css/components-css/Box.css'

interface BoxProps{
    img: string;
    color: string;
    title: string;
    text: string;
}
const Box = ({img, color, title, text}: BoxProps) => {
  return (
    <div className='box'>
      <div className='box-icon' style={{ backgroundColor: color }}>
          <img src={img}/>
      </div>
      <div className='box-text'>
        <h2>{title}</h2>
        <p>{text}</p>
      </div>
    </div>
  )
}

export default Box