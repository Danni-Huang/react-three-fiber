import { useState } from 'react'
import { useStore } from '../store'


export default function UIPanel(){
const [isCollapsed, setIsCollapsed] = useState(true)
const objects = useStore(s=>s.objects)
const selectedId = useStore(s=>s.selectedId)
const updateObject = useStore(s=>s.updateObject)
const select = useStore(s=>s.select)


const selected = objects.find(o=>o.id===selectedId)


return (
    <div className="uiPanel">
        <div style={{display:'flex', justifyContent:'space-between', alignItems:'center'}}>
            <h4>Inspector</h4>
            <button onClick={()=>setIsCollapsed(!isCollapsed)} style={{height:32, width: 32, display:'flex', alignItems:'center', justifyContent:'center'}}>{isCollapsed ? '+':'-'}</button>
        </div>
        {!isCollapsed && (
            <>
        {!selected && (
            <div>No selection — tap/click an object in the scene</div>
        )}
        {selected && (
            <div>
                <div style={{marginBottom:6}}><strong>Type:</strong> {selected.type}</div>
                <label>Color</label>
                <input type="color" value={selected.color} onChange={(e)=>updateObject(selected.id, { color: e.target.value })} style={{width:'100%', height:32}} />
                <div style={{marginTop:8}}>
                    <label>Material</label>
                    <select value={selected.material} onChange={(e)=>updateObject(selected.id, { material: e.target.value })} style={{width:'100%', marginTop:6}}>
                        <option value="standard">Standard</option>
                        <option value="lambert">Lambert</option>
                    </select>
                </div>
            <div style={{marginTop:8}}>
                <button onClick={()=>{ useStore.getState().removeObject(selected.id) }} style={{padding:8, width:'100%'}}>Delete</button>
            </div>
            </div>
        )}


    <hr />
    <div style={{fontSize:12, color:'#555'}}>Controls: pinch to zoom on mobile, two-finger drag to pan. Use transform gizmo to move objects.</div>

    <div style={{marginTop:8}}>
        <div style={{fontSize:12, color:'#333'}}><strong>Scene objects:</strong></div>
        <div style={{maxHeight:120, overflow:'auto', marginTop:6}}>
            {objects.map(o=> (
                <div key={o.id} style={{display:'flex', justifyContent:'space-between', gap:8, padding:'6px 0', alignItems:'center'}}>
                    <div style={{fontSize:13}}>{o.type} — {o.id.slice(0,4)}</div>
                    <div style={{display:'flex', gap:6}}>
                        <button onClick={()=>select(o.id)} style={{padding:'4px 8px'}}>Select</button>
                    </div>
                </div>
            ))}
        </div>
        </div>
        </>
        )}
    </div>
    )
}