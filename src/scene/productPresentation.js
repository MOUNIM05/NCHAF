import {Box3, DoubleSide, Group, MeshStandardMaterial, Vector3} from 'three'
import {preparePrototype} from '../prototypeModel.js'

// Presentation instances own their materials. Cached GLB geometry is shared and never disposed here.
export function preparePresentation(source, variant) {
  const prepared = preparePrototype(source)
  const model = prepared.object.children[0].children[0]
  const materials = []
  const geometries = []
  const highlights = {fans: [], controls: []}
  model.traverse(node => {
    if (!node.isMesh) return
    // Supplied meshes have positions and vertex colors but no normals.
    // Calculate face normals on isolated geometry so real studio lights can illuminate them.
    node.geometry = node.geometry.index ? node.geometry.toNonIndexed() : node.geometry.clone()
    node.geometry.computeVertexNormals()
    geometries.push(node.geometry)
    let color = '#263a33', metalness = 0.65, roughness = 0.28
    if (/rail|hinge|leg|diagonal|frame|hanger|drying_rod|handle|fan_grille/.test(node.name)) color = '#abb5ab'
    if (/garment|towel/.test(node.name)) {
      color = ['#bdb7a3', '#63715b', '#e4ded0', '#8b8a76'][Math.floor(parseInt(node.name.match(/\d+$/)?.[0] || '0') / 7) % 4]
      metalness = 0; roughness = 0.94
    }
    if (/trim|stripe|indicator|lights|status_led|green_ring|fan_blade/.test(node.name)) color = '#b8f36b'
    if (/panel|control_module|rubber|wheel|fan_hub|cabinet_back/.test(node.name)) color = '#121a16'
    const glass = /glass_door/.test(node.name)
    const material = new MeshStandardMaterial({color: glass ? '#9fbba9' : color, metalness: glass ? 0.1 : metalness,
      roughness: glass ? 0.08 : roughness, transparent: glass, opacity: glass ? 0.1 : 1,
      depthWrite: !glass, side: DoubleSide})
    if (/trim|indicator|lights|status_led/.test(node.name)) {
      material.emissive.set('#b8f36b'); material.emissiveIntensity = 0.55
    }
    if (/garment_sleeve/.test(node.name)) {
      material.polygonOffset = true
      material.polygonOffsetFactor = /left/.test(node.name) ? -1 : -2
      material.polygonOffsetUnits = -1
    }
    node.material = material
    materials.push(material)
    if (/fan_|vent_housing|ventilation_module/.test(node.name)) highlights.fans.push(material)
    if (/control_panel|control_module/.test(node.name)) highlights.controls.push(material)
  })

  function pivot(name, position, filter) {
    const group = new Group()
    group.name = name
    group.position.set(...position)
    model.add(group)
    model.updateMatrixWorld(true)
    const selected = []
    model.traverse(node => { if (node.isMesh && filter(node)) selected.push(node) })
    selected.forEach(node => group.attach(node))
    return group
  }

  const articulation = {}
  if (variant === 'home') {
    articulation.left = pivot('door-left', [-0.686, -0.34, 0.12], node => {
      const id = Number(node.name.match(/\d+$/)?.[0]); return id >= 10 && id <= 15
    })
    articulation.right = pivot('door-right', [0.686, -0.34, 0.12], node => {
      const id = Number(node.name.match(/\d+$/)?.[0]); return id >= 16 && id <= 21
    })
  }
  if (variant === 'go') {
    articulation.flap = pivot('case-flap', [0, -0.215, 0.055], node => /case_open_front_flap/.test(node.name))
    articulation.structure = pivot('deployable-structure', [0, -0.16, 0.17], node => /folding_diagonal|second_diagonal|hinge_pin|clothes_rail|towel_rail|hanger_|garment_|^towel_/.test(node.name))
  }
  if (variant === 'classic') {
    articulation.front = pivot('front-legs', [0, 0, 0.68], node => /x_leg_front/.test(node.name))
    articulation.rear = pivot('rear-legs', [0, 0, 0.68], node => /x_leg_rear/.test(node.name))
    articulation.rack = pivot('folding-rack', [0, 0, 1.38], node => /drying_rod|top_long|top_short|hanging_bar|hanger_|garment_/.test(node.name))
  }
  const module = pivot('technology-module', [0, 0, 0], node => /vent_housing|ventilation_module|top_vent_unit|module_green_top_trim/.test(node.name))
  return {...prepared, articulation, module, materials, geometries, highlights, sourceBounds: new Box3().setFromObject(model).getSize(new Vector3())}
}
