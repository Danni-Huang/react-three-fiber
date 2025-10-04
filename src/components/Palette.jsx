import { useStore } from '../store'

function Draggable({ type, children }){
    const onDragStart = (e) => {
        e.dataTransfer.setData('application/x-3d-type', type)
        const img = document.createElement('canvas')
        img.width = 1; img.height =1
        e.dataTransfer.setDragImage(img,0,0)
    }

    const onClick = (e) => {
        if(window.innerWidth > 720) return
        const evt = new CustomEvent('three-drop', {
            detail: { type, nx: 0, ny: 0.5 } 
        })
        document.querySelector('.canvasWrap').dispatchEvent(evt)
    }

    return (
        <div draggable onDragStart={onDragStart} onClick={onClick} className="button">
            {children}
        </div>
    )
}


export default function Palette(){
    return (
        <div>
            <div style={{marginBottom:8}}>Palette</div>
            <div className="palette">
                <Draggable type="box">Box</Draggable>
                <Draggable type="sphere">Sphere</Draggable>
                <Draggable type="cone">Cone</Draggable>
            </div>
            <div style={{marginTop:10, fontSize:13, color:'#9aa4b2'}}>Tip: drag from here into the 3D view (or click to add on mobile)</div>
        </div>
    )
}