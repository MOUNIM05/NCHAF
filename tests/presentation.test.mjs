import assert from 'node:assert/strict'
import {readFile} from 'node:fs/promises'
import test from 'node:test'
import {GLTFLoader} from 'three-stdlib'
import {preparePresentation} from '../src/scene/productPresentation.js'

for (const variant of ['home', 'go', 'classic']) {
  test(`${variant}: studio lighting normals, owned resources and articulation groups preserve the source`, async () => {
    const bytes = await readFile(new URL(`../public/models/nchaf-${variant}.glb`, import.meta.url))
    const source = await new GLTFLoader().parseAsync(bytes.buffer.slice(bytes.byteOffset, bytes.byteOffset + bytes.byteLength), '')
    const original = source.scene.toJSON()
    const prepared = preparePresentation(source.scene, variant)
    let count = 0
    prepared.object.traverse(node => {
      if (!node.isMesh) return
      count++
      assert.ok(node.geometry.attributes.normal, 'Normals exist for physically lit materials')
      assert.notEqual(node.geometry, source.scene.getObjectByName(node.name).geometry)
      assert.notEqual(node.material, source.scene.getObjectByName(node.name).material)
    })
    assert.equal(count, {home: 91, go: 65, classic: 105}[variant])
    if (variant === 'home') assert.equal(prepared.articulation.left.children.length, 6)
    if (variant === 'go') { assert.ok(prepared.articulation.structure.children.length > 20); assert.equal(prepared.articulation.flap.children.length, 1) }
    if (variant === 'classic') { assert.equal(prepared.articulation.front.children.length, 4); assert.equal(prepared.articulation.rear.children.length, 4) }
    assert.ok(prepared.highlights.fans.length > 10)
    assert.ok(prepared.highlights.controls.length >= 1)
    prepared.materials.forEach(material => material.dispose()); prepared.geometries.forEach(geometry => geometry.dispose())
    assert.deepEqual(source.scene.toJSON(), original)
  })
}
