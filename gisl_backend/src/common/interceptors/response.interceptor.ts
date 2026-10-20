import {
  CallHandler,
  ExecutionContext,
  Injectable,
  NestInterceptor,
} from '@nestjs/common';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { ResponseModel } from './response.js';

@Injectable()
export class ResponseInterceptor<T> implements NestInterceptor<T, ResponseModel<T>> {
  intercept(context: ExecutionContext, next: CallHandler): Observable<ResponseModel<T>> {
    return next.handle().pipe(
      map((res) => {
        if (res instanceof ResponseModel) {
          return res;
        }

        if (res && typeof res === 'object' && 'message' in res && 'data' in res) {
          return new ResponseModel(true, res.data, res.message, null);
        }

        if (res && typeof res === 'object' && 'message' in res && Object.keys(res).length === 1) {
          return new ResponseModel(true, null, res.message, null);
        }

        return new ResponseModel(true, res ?? null, 'Success', null);
      }),
    );
  }
}
