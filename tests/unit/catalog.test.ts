import {test} from 'node:test';
import assert from 'node:assert/strict';
import {episodes} from '../../packages/domain/src/index.ts';
test('preserva os nove títulos e sequência',()=>{assert.deepEqual(episodes.map(e=>e.title),["The Awakening","The Rules","Hidden Opportunities","Starting From Zero","The Art of Selling","The Digital Advantage","The Business World","The Money Mindset","Your Next Move"]);assert.deepEqual(episodes.map(e=>e.position),[1,2,3,4,5,6,7,8,9]);});
test('identificadores únicos e catálogo imutável',()=>{assert.equal(new Set(episodes.map(e=>e.id)).size,9);assert.ok(Object.isFrozen(episodes));assert.ok(episodes.every(Object.isFrozen));});
test('catálogo não contém preço nem dados de acesso',()=>{assert.ok(episodes.every(e=>Object.keys(e).sort().join(',')==='description,id,position,title'));});
